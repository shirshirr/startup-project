const express = require('express');
const router = express.Router();
const Investor = require('../models/Investor');
const auth = require('../middleware/auth');

// CRUD routes
router.get('/', auth, async (req, res) => {
  const investors = await Investor.find().sort({ createdAt: -1 });
  res.json(investors);
});

router.post('/', auth, async (req, res) => {
  const inv = new Investor(req.body);
  await inv.save();
  res.json(inv);
});

router.put('/:id', auth, async (req, res) => {
  const inv = await Investor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(inv);
});

router.delete('/:id', auth, async (req, res) => {
  await Investor.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;
