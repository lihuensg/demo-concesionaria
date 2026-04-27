const express = require('express');

const usersController = require('./users.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN'),
  usersController.findAll
);

router.get(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  usersController.findById
);

router.post(
  '/',
  authMiddleware,
  requireRole('ADMIN'),
  usersController.create
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  usersController.update
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('ADMIN'),
  usersController.updateStatus
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  usersController.remove
);

module.exports = router;