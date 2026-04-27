const express = require('express');

const vehicleImagesController = require('./vehicleImages.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/vehicles/:vehicleId/images',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  vehicleImagesController.findAllByVehicle
);

router.post(
  '/vehicles/:vehicleId/images',
  authMiddleware,
  requireRole('ADMIN'),
  vehicleImagesController.create
);

router.patch(
  '/vehicle-images/:imageId/main',
  authMiddleware,
  requireRole('ADMIN'),
  vehicleImagesController.setAsMain
);

router.patch(
  '/vehicle-images/:imageId/order',
  authMiddleware,
  requireRole('ADMIN'),
  vehicleImagesController.updateOrder
);

router.delete(
  '/vehicle-images/:imageId',
  authMiddleware,
  requireRole('ADMIN'),
  vehicleImagesController.remove
);

module.exports = router;