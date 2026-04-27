const express = require('express');

const dashboardController = require('./dashboard.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/summary',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  dashboardController.getSummary
);

router.get(
  '/recent-leads',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  dashboardController.getRecentLeads
);

router.get(
  '/sales-by-week',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  dashboardController.getSalesByWeek
);

module.exports = router;