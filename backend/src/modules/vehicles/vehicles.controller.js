const vehiclesService = require('./vehicles.service');
const {
  createVehicleSchema,
  updateVehicleSchema,
  updateVehicleStatusSchema,
} = require('./vehicles.validation');

async function findAll(req, res, next) {
  try {
    const { search, status } = req.query;

    const vehicles = await vehiclesService.findAll({
      search,
      status,
    });

    return res.status(200).json(vehicles);
  } catch (error) {
    return next(error);
  }
}

async function findById(req, res, next) {
  try {
    const id = Number(req.params.id);

    const vehicle = await vehiclesService.findById(id);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = createVehicleSchema.parse(req.body);

    const vehicle = await vehiclesService.create(data);

    return res.status(201).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    const data = updateVehicleSchema.parse(req.body);

    const vehicle = await vehiclesService.update(id, data);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { status } = updateVehicleStatusSchema.parse(req.body);

    const vehicle = await vehiclesService.updateStatus(id, status);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);

    await vehiclesService.remove(id);

    return res.status(200).json({
      message: 'Vehicle deleted successfully',
    });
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