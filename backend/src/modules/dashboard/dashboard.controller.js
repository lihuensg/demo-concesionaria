const dashboardService = require('./dashboard.service');

async function getSummary(req, res, next) {
  try {
    const summary = await dashboardService.getSummary();

    return res.status(200).json(summary);
  } catch (error) {
    return next(error);
  }
}

async function getRecentLeads(req, res, next) {
  try {
    const { limit } = req.query;

    const leads = await dashboardService.getRecentLeads(limit || 5);

    return res.status(200).json(leads);
  } catch (error) {
    return next(error);
  }
}

async function getSalesByWeek(req, res, next) {
  try {
    const salesByWeek = await dashboardService.getSalesByWeek();

    return res.status(200).json(salesByWeek);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getSummary,
  getRecentLeads,
  getSalesByWeek,
};