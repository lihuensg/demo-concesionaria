const vehicleImagesService = require('./vehicleImages.service');
const parseId = require('../../utils/parseId');
const {
  createVehicleImageSchema,
  updateImageOrderSchema,
} = require('./vehicleImages.validation');

async function findAllByVehicle(req, res, next) {
  try {
    const vehicleId = parseId(req.params.vehicleId, 'vehicle ID');

    const images = await vehicleImagesService.findAllByVehicle(vehicleId);

    return res.status(200).json(images);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const vehicleId = parseId(req.params.vehicleId, 'vehicle ID');
    const data = createVehicleImageSchema.parse(req.body);

    const image = await vehicleImagesService.create(vehicleId, data);

    return res.status(201).json(image);
  } catch (error) {
    return next(error);
  }
}

async function setAsMain(req, res, next) {
  try {
    const imageId = parseId(req.params.imageId, 'vehicle image ID');

    const image = await vehicleImagesService.setAsMain(imageId);

    return res.status(200).json(image);
  } catch (error) {
    return next(error);
  }
}

async function updateOrder(req, res, next) {
  try {
    const imageId = parseId(req.params.imageId, 'vehicle image ID');
    const { sortOrder } = updateImageOrderSchema.parse(req.body);

    const image = await vehicleImagesService.updateOrder(imageId, sortOrder);

    return res.status(200).json(image);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const imageId = parseId(req.params.imageId, 'vehicle image ID');

    const result = await vehicleImagesService.remove(imageId);

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  findAllByVehicle,
  create,
  setAsMain,
  updateOrder,
  remove,
};