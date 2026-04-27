const settingsService = require('./settings.service');
const { updateSettingsSchema } = require('./settings.validation');

async function getSettings(req, res, next) {
  try {
    const settings = await settingsService.getSettings();

    return res.status(200).json(settings);
  } catch (error) {
    return next(error);
  }
}

async function updateSettings(req, res, next) {
  try {
    const data = updateSettingsSchema.parse(req.body);

    const settings = await settingsService.updateSettings(data);

    return res.status(200).json(settings);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getSettings,
  updateSettings,
};