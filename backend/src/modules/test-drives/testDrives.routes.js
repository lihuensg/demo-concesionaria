const express = require('express');

const testDrivesController = require('./testDrives.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  testDrivesController.findAll
);

router.get(
  '/:id',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  testDrivesController.findById
);

router.post(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  testDrivesController.create
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  testDrivesController.update
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  testDrivesController.updateStatus
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  testDrivesController.remove
);

module.exports = router;