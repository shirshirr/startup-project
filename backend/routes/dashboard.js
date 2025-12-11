const express = require('express');
const router = express.Router();
const Investor = require('../models/Investor');
const Startup = require('../models/Startup');
const auth = require('../middleware/auth');

// DASHBOARD SUMMARY API
router.get('/', auth, async (req, res) => {
  try {
    // Get counts
    const totalInvestors = await Investor.countDocuments();
    const totalStartups = await Startup.countDocuments();

    // Simple match count logic (You can replace with your algorithm)
    const startups = await Startup.find();
    const investors = await Investor.find();

    let matchedCount = 0;

    startups.forEach(startup => {
      investors.forEach(inv => {
        if (
          inv.sectors.includes(startup.sector) &&
          inv.min <= startup.fundingAsked &&
          inv.max >= startup.fundingAsked &&
          inv.stage === startup.stage
        ) {
          matchedCount++;
        }
      });
    });

    res.json({
      totalInvestors,
      totalStartups,
      matchedCount
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error while loading dashboard" });
  }
});

module.exports = router;
