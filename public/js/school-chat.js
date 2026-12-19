'use strict';
(() => {
  const phrases = {
    '/teacher/attendance': ['mark attendance', 'record absence', 'absent students', 'parent absence alerts'],
    '/teacher/marks': ['enter grades', 'enter marks', 'record exam scores'],
    '/teacher/homework': ['assign homework', 'post assignment'],
    '/teacher/leaves': ['approve leave', 'leave request'],
    '/teacher/timetable': ['class schedule', 'teaching periods'],
    '/teacher/students': ['class roster', 'student list'],
    '/student/attendance': ['my attendance', 'absent days', 'attendance history'],
    '/student/report-card': ['report card', 'exam grades', 'view marks', 'exam scores'],
    '/student/homework': ['homework due', 'upcoming assignments'],
    '/student/timetable': ['class schedule', 'lesson periods'],
    '/parent/leave': ['apply for leave', 'request leave', 'absence permission'],
    '/hm/reports/attendance': ['attendance report', 'attendance csv', 'attendance summary'],
    '/hm/staff-attendance': ['staff attendance', 'teacher attendance'],
    '/hm/scholarships': ['student scholarships', 'financial aid'],
    '/hm/exams': ['exam schedule', 'set up exams'],
    '/dashboard': ['home page', 'dashboard'],
    '/notices': ['school notices', 'announcements'],
    '/calendar': ['holiday calendar', 'school events'],
    '/profile': ['edit profile', 'account details'],
    '/change-password': ['change password', 'new password'],
  };
  const ignored = new Set(['a','an','the','how','can','i','my','do','where','is','to','for','please','of','in','me','find','see','view','on','open','show']);
  function words(value) {
    return new Set((String(value).normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || [])
      .filter((word) => !ignored.has(word)));
  }
  function score(q, target) {
    const shared = [...q].filter((word) => target.has(word)).length;
    return shared ? shared / Math.sqrt(q.size * target.size) : 0;
  }
  function safeLink(href) { return typeof href === 'string' && /^\/[a-z0-9/-]+$/i.test(href) && !href.startsWith('//'); }
  function findPages(question, pages, role) {
    const query = words(String(question).slice(0, 600));
    return pages.filter((p) => safeLink(p.href)).map((page) => {
      const aliases = [...(phrases[page.href] || []), page.label];
      if (role === 'parent' && page.href === '/dashboard') aliases.push('child attendance', 'absence alerts', 'child homework', 'child grades', 'report card', 'attendance notice');
      return { ...page, score: Math.max(0, ...aliases.map((alias) => score(query, words(alias)))) };
    }).filter((p) => p.score >= 0.48).sort((a, b) => b.score - a.score).slice(0, 3);
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = { findPages, safeLink };
    return;
  }
  const ui = document.querySelector('[data-school-chat]');
  if (!ui) return;
  const form = ui.querySelector('form');
  const input = form.elements.question;
  const general = ui.querySelector('[data-ask-ai]');
  const messages = ui.querySelector('[role="log"]');
  const status = ui.querySelector('[data-chat-status]');
  const pages = [...ui.querySelectorAll('[data-guide-page]')].map((link) => ({
    href: link.getAttribute('href'), label: link.textContent.trim(),
  }));
  function append(kind, text, links = []) {
    const row = document.createElement('div');
    row.className = `school-chat-line ${kind}`;
    const p = document.createElement('p');
    p.textContent = text;
    row.append(p);
    for (const item of links) {
      if (!safeLink(item.href)) continue;
      const link = document.createElement('a');
      link.href = item.href;
      link.textContent = item.label;
      row.append(link);
    }
    messages.append(row);
    while (messages.children.length > 40) messages.firstElementChild.remove();
    messages.scrollTop = messages.scrollHeight;
  }
  ui.addEventListener('toggle', async () => {
    if (!ui.open) return;
    input.focus();
    if (ui.dataset.probed) return;
    ui.dataset.probed = 'yes';
    try {
      const response = await fetch('/school-chat/status', { cache: 'no-store' });
      const state = response.ok ? await response.json() : {};
      general.hidden = state.enabled !== true;
      status.textContent = state.enabled ? 'AI answers may be wrong. Don’t enter names, IDs, or contact details.' :
        'General AI is not enabled. Find a page still works.';
    } catch {
      status.textContent = 'General AI status is unavailable. Find a page still works.';
    }
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || question.length > 600) return;
    const ai = event.submitter === general;
    append('question', question);
    input.value = '';
    if (!ai) {
      const matches = findPages(question, pages, ui.dataset.role);
      append('answer', matches.length ? 'Try these pages:' :
        'I couldn’t find a page for that. Try a feature name, like attendance or homework.', matches);
      return;
    }
    general.disabled = true;
    status.textContent = 'Thinking…';
    try {
      const response = await fetch('/school-chat/ask', {
        method: 'POST',
        body: new URLSearchParams({ _csrf: form.elements._csrf.value, question, mode: 'general' }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json();
      append('answer', response.ok ? data.answer : (data.error || 'AI is unavailable.'));
    } catch {
      append('answer', 'I couldn’t get an AI answer. Try again or use Find a page.');
    } finally {
      general.disabled = false;
      status.textContent = 'AI answers may be wrong. Don’t enter names, IDs, or contact details.';
    }
  });
})();
