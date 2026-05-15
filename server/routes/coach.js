const express = require('express');
const router = express.Router();
const { evaluateAnswer } = require('../services/ai');
const { optionalAuth } = require('../middleware/authMiddleware');

router.post('/evaluate', optionalAuth, async (req, res) => {
  try {
    const { question, answer } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }

    const result = await evaluateAnswer(question, answer);
    res.json(result);
  } catch (error) {
    console.error('Evaluate error', error);
    res.status(500).json({ error: 'Failed to evaluate answer' });
  }
});

module.exports = router;
