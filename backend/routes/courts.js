const express = require('express');
const router = express.Router();
const Court = require('../models/Court');

// GET /api/courts
// Optional query param: ?sport=baseball|pickleball|cricket
router.get('/', async (req, res) => {
  try {
    const filter = { available: true };
    if (req.query.sport) {
      filter.sport = req.query.sport;
    }
    const courts = await Court.find(filter).sort({ createdAt: 1 });
    res.json(courts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/courts/:id
router.get('/:id', async (req, res) => {
  try {
    const court = await Court.findById(req.params.id);
    if (!court) {
      return res.status(404).json({ message: 'Court not found' });
    }
    res.json(court);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
