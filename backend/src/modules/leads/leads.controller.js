const leadsService = require('./leads.service');
const parseId = require('../../utils/parseId');
const {
  createLeadSchema,
  updateLeadSchema,
  updateLeadStatusSchema,
} = require('./leads.validation');

async function findAll(req, res, next) {
  try {
    const { search, status, vehicleId, date } = req.query;

    const leads = await leadsService.findAll({
      search,
      status,
      vehicleId,
      date,
    });

    return res.status(200).json(leads);
  } catch (error) {
    return next(error);
  }
}

async function findById(req, res, next) {
  try {
    const id = parseId(req.params.id, 'lead ID');

    const lead = await leadsService.findById(id);

    return res.status(200).json(lead);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = createLeadSchema.parse(req.body);

    const lead = await leadsService.create(data);

    return res.status(201).json(lead);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const id = parseId(req.params.id, 'lead ID');
    const data = updateLeadSchema.parse(req.body);

    const lead = await leadsService.update(id, data);

    return res.status(200).json(lead);
  } catch (error) {
    return next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const id = parseId(req.params.id, 'lead ID');
    const { status } = updateLeadStatusSchema.parse(req.body);

    const lead = await leadsService.updateStatus(id, status);

    return res.status(200).json(lead);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const id = parseId(req.params.id, 'lead ID');

    await leadsService.remove(id);

    return res.status(200).json({
      message: 'Lead deleted successfully',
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