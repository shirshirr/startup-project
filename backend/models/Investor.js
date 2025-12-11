const mongoose = require('mongoose');

const InvestorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sectors: { type: [String], default: [] },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 0 },
  stage: { type: String, default: 'Seed' },
  risk: { type: String, default: 'Moderate' },
  location: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Investor', InvestorSchema);
