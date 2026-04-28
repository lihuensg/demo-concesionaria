const express = require('express');
const publicController = require('./public.controller');

const router = express.Router();

router.get('/settings', publicController.getSettings);
router.get('/vehicles', publicController.getVehicles);
router.get('/vehicles/:id', publicController.getVehicleById);
router.post('/leads', publicController.createLead);
router.post('/test-drives', publicController.createTestDrive);

module.exports = router;
