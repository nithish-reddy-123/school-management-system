'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const { once } = require('node:events');
const schoolChat = require('../src/routes/schoolChat');
const { csrf } = require('../src/middleware/auth');

test('chat HTTP endpoint enforces authentication, CSRF, role and user limits', async (t) => {
  const calls = [];
  const app = express();
  app.use(express.urlencoded({ extended: false }));
  app.use((req, res, next) => {
    const role = req.get('x-fixture-role');
    if (role) req.user = { role, id: role };
    res.locals.lang = 'en';
    req.session = { csrfToken: 'fixture-csrf' };
    res.render = (_view, data) => res.status(data.status || res.statusCode).json(data);
    next();
  });
  app.use('/school-chat', schoolChat({
    isEnabled: (role) => ['teacher', 'parent', 'headmaster'].includes(role),
    answer: async (input) => { calls.push(input); return 'Example answer'; },
  }));
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}/school-chat`;
  const req = (role, { csrfToken = 'fixture-csrf', mode = 'general' } = {}) =>
    fetch(base + '/ask', { method: 'POST',
      headers: role ? { 'x-fixture-role': role } : {},
      body: new URLSearchParams({ _csrf: csrfToken, mode, question: 'Explain fractions.', role: 'headmaster' }) });
  assert.equal((await req(null)).status, 401);
  assert.equal((await req('teacher', { csrfToken: 'wrong' })).status, 403);
  assert.equal((await req('outside')).status, 403);
  assert.equal((await req('student')).status, 503);
  assert.equal((await req('teacher', { mode: 'guide' })).status, 400);
  const sent = await req('teacher');
  assert.equal(sent.headers.get('cache-control'), 'private, no-store');
  assert.deepEqual(await sent.json(), { answer: 'Example answer' });
  assert.deepEqual(calls[0], { role: 'teacher', lang: 'en', question: 'Explain fractions.' });
  for (let i = 0; i < 4; i++) assert.equal((await req('teacher')).status, 200);
  assert.equal((await req('teacher')).status, 429);
  assert.equal(calls.length, 5);
});
