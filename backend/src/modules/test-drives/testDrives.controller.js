const testDrivesService = require('./testDrives.service');
const parseId = require('../../utils/parseId');

const {
  createTestDriveSchema,
  updateTestDriveSchema,
  updateTestDriveStatusSchema,
} = require('./testDrives.validation');

async function findAll(req, res, next) {
  try {
    const { search, status, vehicleId, date } = req.query;

    const testDrives = await testDrivesService.findAll({
      search,
      status,
      vehicleId,
      date,
    });

    return res.status(200).json(testDrives);
  } catch (error) {
    return next(error);
  }
}

async function findById(req, res, next) {
  try {
    const id = parseId(req.params.id, 'test drive ID');

    const testDrive = await testDrivesService.findById(id);

    return res.status(200).json(testDrive);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = createTestDriveSchema.parse(req.body);

    const testDrive = await testDrivesService.create(data);

    return res.status(201).json(testDrive);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const id = parseId(req.params.id, 'test drive ID');
    const data = updateTestDriveSchema.parse(req.body);

    const testDrive = await testDrivesService.update(id, data);

    return res.status(200).json(testDrive);
  } catch (error) {
    return next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const id = parseId(req.params.id, 'test drive ID');
    const { status } = updateTestDriveStatusSchema.parse(req.body);

    const testDrive = await testDrivesService.updateStatus(id, status);

    return res.status(200).json(testDrive);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const id = parseId(req.params.id, 'test drive ID');

    const result = await testDrivesService.remove(id);

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  updateStatus,
  remove,
};