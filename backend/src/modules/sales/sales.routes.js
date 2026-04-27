const express = require('express');

const salesController = require('./sales.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  salesController.findAll
);

router.get(
  '/:id',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  salesController.findById
);

router.post(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  salesController.create
);

module.exports = router;