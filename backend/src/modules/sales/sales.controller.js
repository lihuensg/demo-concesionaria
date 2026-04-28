const salesService = require('./sales.service');
const parseId = require('../../utils/parseId');
const { createSaleSchema } = require('./sales.validation');

async function findAll(req, res, next) {
  try {
    const sales = await salesService.findAll();

    return res.status(200).json(sales);
  } catch (error) {
    return next(error);
  }
}

async function findById(req, res, next) {
  try {
    const id = parseId(req.params.id, 'sale ID');

    const sale = await salesService.findById(id);

    return res.status(200).json(sale);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = createSaleSchema.parse(req.body);

    const sale = await salesService.create(data);

    return res.status(201).json(sale);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  findAll,
  findById,
  create,
};