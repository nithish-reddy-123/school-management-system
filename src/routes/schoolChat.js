'use strict';
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { requireRole, verifyCsrf } = require('../middleware/auth');
const { createSchoolChat, normalizeQuestion } = require('../services/schoolChat');

const roles = ['student', 'parent', 'teacher', 'headmaster'];
function schoolChatRouter(chat = createSchoolChat()) {
  const router = express.Router();
  let active = 0;
  router.use((req, res, next) => {
    res.set('Cache-Control', 'private, no-store');
    if (!req.user) return res.status(401).json({ error: 'Sign in to use the chatbot.' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Unavailable for this account.' });
    return next();
  });
  router.use(requireRole(...roles));
  router.get('/status', (req, res) => res.json({ enabled: chat.isEnabled(req.user.role) }));
  const limit = rateLimit({ windowMs: 60_000, limit: 6, keyGenerator: (req) => `school-chat:${req.user.id}`,
    standardHeaders: 'draft-8', legacyHeaders: false,
    message: { error: 'Too many questions. Please try again in a minute.' } });
  router.post('/ask', (req, res, next) => {
    if (!req.session || !verifyCsrf(req)) return res.status(403).json({ error: 'Refresh the page and try again.' });
    return next();
  }, limit, async (req, res) => {
    if (req.body?.mode !== 'general') return res.status(400).json({ error: 'Choose Ask AI to use general chat.' });
    if (!chat.isEnabled(req.user.role)) return res.status(503).json({ error: 'General AI answers are not enabled.' });
    if (!normalizeQuestion(req.body?.question)) return res.status(400).json({ error: 'Enter a question of up to 600 characters.' });
    if (active >= 3) return res.status(429).json({ error: 'The chatbot is busy. Please try again shortly.' });
    active++;
    try {
      const answer = await chat.answer({ question: req.body.question, role: req.user.role, lang: res.locals.lang });
      return res.json({ answer });
    } catch {
      return res.status(502).json({ error: 'The AI model isn’t responding. You can still use Find a page.' });
    } finally {
      active--;
    }
  });
  return router;
}
module.exports = schoolChatRouter;
