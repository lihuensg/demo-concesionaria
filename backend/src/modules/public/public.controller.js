const publicService = require('./public.service');
const parseId = require('../../utils/parseId');
const { createPublicLeadSchema, createPublicTestDriveSchema } = require('./public.validation');

async function getSettings(req, res, next) {
  try {
    const settings = await publicService.getSettings();

    return res.status(200).json(settings);
  } catch (error) {
    return next(error);
  }
}

async function getVehicles(req, res, next) {
  try {
    const params = {
      search: req.query.search,
      minPrice: req.query.minPrice,
      maxPrice: req.query.maxPrice,
      year: req.query.year,
      status: req.query.status,
      promotionTag: req.query.promotionTag,
      featured: req.query.featured,
    };

    const vehicles = await publicService.getVehicles(params);

    return res.status(200).json(vehicles);
  } catch (error) {
    return next(error);
  }
}

async function getVehicleById(req, res, next) {
  try {
    const id = parseId(req.params.id, 'vehicle ID');

    const vehicle = await publicService.getVehicleById(id);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function createLead(req, res, next) {
  try {
    const data = createPublicLeadSchema.parse(req.body);

    const lead = await publicService.createLead(data);

    return res.status(201).json(lead);
  } catch (error) {
    return next(error);
  }
}

async function createTestDrive(req, res, next) {
  try {
    const data = createPublicTestDriveSchema.parse(req.body);

    const testDrive = await publicService.createTestDrive(data);

    return res.status(201).json(testDrive);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getSettings,
  getVehicles,
  getVehicleById,
  createLead,
  createTestDrive,
};
