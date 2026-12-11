const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

// Get system metrics
router.get('/system', authMiddleware, (req, res) => {
  try {
    // TODO: Get actual system metrics using os module or external monitoring tool
    const metrics = {
      cpu: Math.random() * 100,
      memory: Math.random() * 100,
      disk: Math.random() * 100,
      uptime: process.uptime(),
      timestamp: new Date(),
    };

    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch system metrics' });
  }
});

// Get financial metrics
router.get('/financial', authMiddleware, (req, res) => {
  try {
    // TODO: Call external APIs (HRIS, Procurement, Invoicing)
    const metrics = {
      revenue: {
        total: Math.floor(Math.random() * 1000000000),
        trend: Math.random() * 20 - 10,
        mtd: Math.floor(Math.random() * 500000000),
      },
      spending: {
        total: Math.floor(Math.random() * 500000000),
        trend: Math.random() * 20 - 10,
        mtd: Math.floor(Math.random() * 300000000),
      },
      invoicing: {
        outstanding: Math.floor(Math.random() * 100000000),
        collection_rate: Math.random() * 100,
      },
      budget: {
        utilization: Math.random() * 100,
      },
      timestamp: new Date(),
    };

    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch financial metrics' });
  }
});

// Get all metrics (combined)
router.get('/all', authMiddleware, (req, res) => {
  try {
    const metrics = {
      system: {
        cpu: Math.random() * 100,
        memory: Math.random() * 100,
        disk: Math.random() * 100,
        uptime: process.uptime(),
      },
      revenue: {
        total: Math.floor(Math.random() * 1000000000),
        trend: Math.random() * 20 - 10,
      },
      spending: {
        total: Math.floor(Math.random() * 500000000),
        trend: Math.random() * 20 - 10,
      },
      invoicing: {
        outstanding: Math.floor(Math.random() * 100000000),
      },
      budget: {
        utilization: Math.random() * 100,
      },
      hr: {
        employees: Math.floor(Math.random() * 500 + 100),
        attendance: Math.random() * 100,
      },
      timestamp: new Date(),
    };

    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

module.exports = router;
