const express = require('express');

const settingsController = require('./settings.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  settingsController.getSettings
);

router.put(
  '/',
  authMiddleware,
  requireRole('ADMIN'),
  settingsController.updateSettings
);

module.exports = router;