const express = require('express');

const leadsController = require('./leads.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  leadsController.findAll
);

router.get(
  '/:id',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  leadsController.findById
);

router.post(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  leadsController.create
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  leadsController.update
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  leadsController.updateStatus
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  leadsController.remove
);

module.exports = router;