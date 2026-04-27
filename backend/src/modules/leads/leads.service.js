const prisma = require('../../config/prisma');
const notificationsService = require('../notifications/notifications.service');

function buildLeadWhere({ search, status, vehicleId, date }) {
  const where = {};

  if (status) {
    where.status = status;
  }

  if (vehicleId) {
    where.vehicleId = Number(vehicleId);
  }

  if (date) {
    const startDate = new Date(date);
    const endDate = new Date(date);

    endDate.setDate(endDate.getDate() + 1);

    where.createdAt = {
      gte: startDate,
      lt: endDate,
    };
  }

  if (search) {
    where.OR = [
      {
        fullName: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        phone: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        email: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        vehicle: {
          brand: {
            contains: search,
            mode: 'insensitive',
          },
        },
      },
      {
        vehicle: {
          model: {
            contains: search,
            mode: 'insensitive',
          },
        },
      },
    ];
  }

  return where;
}

async function findAll({ search, status, vehicleId, date }) {
  const where = buildLeadWhere({
    search,
    status,
    vehicleId,
    date,
  });

  return prisma.lead.findMany({
    where,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      vehicle: true,
    },
  });
}

async function findById(id) {
  const lead = await prisma.lead.findUnique({
    where: { id },
    include: {
      vehicle: true,
      sales: true,
      notifications: true,
    },
  });

  if (!lead) {
    const error = new Error('Lead not found');
    error.statusCode = 404;
    throw error;
  }

  return lead;
}

async function validateVehicleExists(vehicleId) {
  if (!vehicleId) return;

  const vehicle = await prisma.vehicle.findFirst({
    where: {
      id: vehicleId,
      deletedAt: null,
    },
  });

  if (!vehicle) {
    const error = new Error('Vehicle not found');
    error.statusCode = 404;
    throw error;
  }
}

async function create(data) {
  await validateVehicleExists(data.vehicleId);

  const lead = await prisma.lead.create({
    data: {
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      vehicleId: data.vehicleId,
      message: data.message,
      status: data.status,
    },
    include: {
      vehicle: true,
    },
  });

  await notificationsService.createNewLeadNotification(lead);

  return lead;
}

async function update(id, data) {
  await findById(id);
  await validateVehicleExists(data.vehicleId);

  return prisma.lead.update({
    where: { id },
    data,
    include: {
      vehicle: true,
    },
  });
}

async function updateStatus(id, status) {
  await findById(id);

  return prisma.lead.update({
    where: { id },
    data: {
      status,
    },
    include: {
      vehicle: true,
    },
  });
}

async function remove(id) {
  await findById(id);

  return prisma.lead.delete({
    where: { id },
  });
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  updateStatus,
  remove,
};