const usersService = require('./users.service');
const parseId = require('../../utils/parseId');
const {
  createUserSchema,
  updateUserSchema,
  updateUserStatusSchema,
} = require('./users.validation');

async function findAll(req, res, next) {
  try {
    const users = await usersService.findAll();

    return res.status(200).json(users);
  } catch (error) {
    return next(error);
  }
}

async function findById(req, res, next) {
  try {
    const id = parseId(req.params.id, 'user ID');

    const user = await usersService.findById(id);

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = createUserSchema.parse(req.body);

    const user = await usersService.create(data);

    return res.status(201).json(user);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const id = parseId(req.params.id, 'user ID');
    const data = updateUserSchema.parse(req.body);

    const user = await usersService.update(id, data);

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const id = parseId(req.params.id, 'user ID');
    const { isActive } = updateUserStatusSchema.parse(req.body);

    const user = await usersService.updateStatus(id, isActive);

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const id = parseId(req.params.id, 'user ID');

    const result = await usersService.remove(id);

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