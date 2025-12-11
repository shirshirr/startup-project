const mongoose = require('mongoose');

const StartupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sector: { type: String, default: '' },
  stage: { type: String, default: 'Seed' },
  fundingAsked: { type: Number, default: 0 },
  location: { type: String, default: '' },
  description: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Startup', StartupSchema);
