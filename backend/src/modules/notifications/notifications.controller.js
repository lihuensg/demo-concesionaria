const notificationsService = require('./notifications.service');
const parseId = require('../../utils/parseId');

async function findAll(req, res, next) {
  try {
    const notifications = await notificationsService.findAll();

    return res.status(200).json(notifications);
  } catch (error) {
    return next(error);
  }
}

async function findLatest(req, res, next) {
  try {
    const notifications = await notificationsService.findLatest();

    return res.status(200).json(notifications);
  } catch (error) {
    return next(error);
  }
}

async function markAsRead(req, res, next) {
  try {
    const id = parseId(req.params.id, 'notification ID');

    const notification = await notificationsService.markAsRead(id);

    return res.status(200).json(notification);
  } catch (error) {
    return next(error);
  }
}

async function markAllAsRead(req, res, next) {
  try {
    const result = await notificationsService.markAllAsRead();

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  findAll,
  findLatest,
  markAsRead,
  markAllAsRead,
};