const express = require('express');

const notificationsController = require('./notifications.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/latest',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  notificationsController.findLatest
);

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  notificationsController.findAll
);

router.patch(
  '/read-all',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  notificationsController.markAllAsRead
);

router.patch(
  '/:id/read',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  notificationsController.markAsRead
);

module.exports = router;