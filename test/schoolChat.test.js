'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const ejs = require('ejs');
const { findPages, safeLink } = require('../public/js/school-chat');
const { createSchoolChat, normalizeQuestion, configuredEndpoint } = require('../src/services/schoolChat');

const env = { SCHOOL_CHAT_OLLAMA_URL: 'http://127.0.0.1:11434', SCHOOL_CHAT_MODEL: 'school-local:latest' };
test('finds role-specific pages and understands alternate phrasing', () => {
  const teacher = [{ href: '/teacher/marks', label: 'Marks Entry' }, { href: '/teacher/attendance', label: 'Attendance' }];
  assert.equal(findPages('Where do I record exam scores?', teacher, 'teacher')[0].href, '/teacher/marks');
  assert.equal(findPages('How do I mark attendance?', teacher, 'teacher')[0].href, '/teacher/attendance');
  const parent = [{ href: '/dashboard', label: 'My Children' }, { href: '/parent/leave', label: 'Apply for Leave' }];
  assert.equal(findPages('Where are absence alerts?', parent, 'parent')[0].href, '/dashboard');
  assert.equal(findPages('How do I request leave?', parent, 'parent')[0].href, '/parent/leave');
  assert.deepEqual(findPages('How do I enter exam scores?', parent, 'parent'), []);
});
test('matches a localized role menu without inventing links', () => {
  assert.equal(findPages('హాజరు', [{ href: '/student/attendance', label: 'హాజరు' }], 'student')[0].href, '/student/attendance');
  assert.equal(safeLink('//external.test'), false);
  assert.equal(safeLink('javascript:alert(1)'), false);
  assert.deepEqual(findPages('atlas weather', [{ href: '/calendar', label: 'Calendar' }], 'student'), []);
});
test('general chat availability is configured separately for students', () => {
  const chat = createSchoolChat({ env });
  for (const role of ['teacher', 'parent', 'headmaster']) assert.equal(chat.isEnabled(role), true);
  assert.equal(chat.isEnabled('student'), false);
  assert.equal(createSchoolChat({ env: { ...env, SCHOOL_CHAT_STUDENT_ENABLED: 'true' } }).isEnabled('student'), true);
  assert.equal(chat.isEnabled('guest'), false);
  assert.equal(createSchoolChat({ env: {} }).isEnabled('teacher'), false);
});
test('rejects malformed model destinations and cloud model aliases', () => {
  for (const url of ['file:///tmp/file', 'https://pass@example.test', 'https://example.test/other']) {
    assert.equal(configuredEndpoint({ ...env, SCHOOL_CHAT_OLLAMA_URL: url }), null);
  }
  assert.equal(configuredEndpoint({ ...env, SCHOOL_CHAT_MODEL: 'school-cloud' }), null);
});
test('sends the bounded question and system guidance, not student records', async () => {
  const chat = createSchoolChat({ env, request: async (url, options) => {
    assert.equal(url.toString(), 'http://127.0.0.1:11434/api/chat');
    assert.equal(options.redirect, 'error');
    const body = JSON.parse(options.body);
    assert.equal(body.messages.length, 2);
    assert.equal(body.messages[1].content, 'Explain fractions. [email removed] [number removed]');
    assert.ok(!JSON.stringify(body).includes('secret database row'));
    return { ok: true, json: async () => ({ message: { content: 'A fraction shows part of a whole.' } }) };
  } });
  const answer = await chat.answer({ role: 'parent', lang: 'en',
    question: 'Explain fractions. example@school.test 9876543210', privateRecord: 'secret database row' });
  assert.match(answer, /part of a whole/);
  assert.equal(normalizeQuestion('a'.repeat(601)), null);
});
test('portal widget renders only supplied role links and HTML-escapes labels', async () => {
  const html = await ejs.renderFile(require.resolve('../views/partials/school_chat.ejs'), {
    user: { role: 'parent' }, nav: [{ items: [{ href: '/parent/leave', key: 'leave' }] }],
    t: () => '<leave>', csrfToken: 'fixture', icon: () => '',
  });
  assert.match(html, /data-role="parent"/);
  assert.match(html, /href="\/parent\/leave" data-guide-page>\s*&lt;leave&gt;/);
  assert.doesNotMatch(html, /\/teacher\/attendance/);
  assert.match(html, /role="log"/);
});
