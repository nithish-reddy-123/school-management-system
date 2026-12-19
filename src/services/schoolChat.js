'use strict';

const roles = new Set(['student', 'parent', 'teacher', 'headmaster']);
const languages = { en: 'English', hi: 'Hindi', te: 'Telugu' };
const MAX_QUESTION = 600;
function normalizeQuestion(value) {
  if (typeof value !== 'string') return null;
  const question = value.trim();
  if (!question || question.length > MAX_QUESTION) return null;
  return question
    .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '[email removed]')
    .replace(/\+?\d(?:[ -]?\d){9,14}/g, '[number removed]');
}
function configuredEndpoint(env) {
  const model = env.SCHOOL_CHAT_MODEL;
  if (typeof model !== 'string' || !/^[a-z0-9][a-z0-9_.:/-]{0,119}$/i.test(model) ||
      model.toLowerCase().endsWith('-cloud') || model.toLowerCase().endsWith(':cloud')) return null;
  try {
    const base = new URL(env.SCHOOL_CHAT_OLLAMA_URL);
    if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password ||
        base.search || base.hash || base.pathname !== '/') return null;
    return new URL('/api/chat', base);
  } catch { return null; }
}
function createSchoolChat({ env = process.env, request = fetch } = {}) {
  const endpoint = configuredEndpoint(env);
  return {
    isEnabled(role) {
      return Boolean(endpoint) && roles.has(role) &&
        (role !== 'student' || env.SCHOOL_CHAT_STUDENT_ENABLED === 'true');
    },
    async answer({ question, role, lang }) {
      if (!this.isEnabled(role)) throw new Error('chat unavailable');
      const prompt = normalizeQuestion(question);
      if (!prompt) throw new Error('invalid question');
      const headers = { 'Content-Type': 'application/json' };
      if (env.SCHOOL_CHAT_AUTH_TOKEN) headers.Authorization = `Bearer ${env.SCHOOL_CHAT_AUTH_TOKEN}`;
      const response = await request(endpoint, {
        method: 'POST', headers, signal: AbortSignal.timeout(12000), redirect: 'error',
        body: JSON.stringify({
          model: env.SCHOOL_CHAT_MODEL, stream: false,
          options: { temperature: 0.2, num_predict: 320 },
          messages: [
            { role: 'system', content: 'You are a school portal help chatbot. Give concise, age-appropriate answers ' +
              'to educational and general school questions. Reply in the user\'s question language if clear; otherwise ' +
              `use ${languages[lang] || 'English'}. The user's portal role is ${role}. ` +
              'You have no access to personal records, messages or staff systems. Do not ask for identifying information, ' +
              'diagnose, assign grades, predict eligibility, or claim a change was made. For portal navigation ' +
              'use only the in-app guide; do not invent URLs. For unsafe requests or urgent personal matters ' +
              'keep the response appropriate and point to a trusted adult or staff member when relevant.' },
            { role: 'user', content: prompt },
          ],
        }),
      });
      if (!response.ok) throw new Error('model unavailable');
      const data = await response.json();
      const answer = data?.message?.content;
      if (typeof answer !== 'string' || !answer.trim()) throw new Error('empty response');
      return answer.trim().slice(0, 3000);
    },
  };
}

module.exports = { createSchoolChat, configuredEndpoint, normalizeQuestion, MAX_QUESTION };
