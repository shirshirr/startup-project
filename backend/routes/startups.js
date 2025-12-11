const express = require('express');
const router = express.Router();
const Startup = require('../models/Startup');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const list = await Startup.find().sort({ createdAt: -1 });
  res.json(list);
});

router.post('/', auth, async (req, res) => {
  const s = new Startup(req.body);
  await s.save();
  res.json(s);
});

router.put('/:id', auth, async (req, res) => {
  const s = await Startup.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(s);
});

router.delete('/:id', auth, async (req, res) => {
  await Startup.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;
