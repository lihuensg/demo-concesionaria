const prisma = require('../../config/prisma');
const notificationsService = require('../notifications/notifications.service');

function buildVehicleWhere({ search, status }) {
  const where = {
    deletedAt: null,
  };

  if (status) {
    where.status = status;
  }

  if (search) {
    where.OR = [
      {
        brand: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        model: {
          contains: search,
          mode: 'insensitive',
        },
      },
    ];
  }

  return where;
}

async function findAll({ search, status }) {
  const where = buildVehicleWhere({ search, status });

  return prisma.vehicle.findMany({
    where,
    orderBy: [
      { isFeatured: 'desc' },
      { createdAt: 'desc' },
    ],
    include: {
      images: {
        orderBy: {
          sortOrder: 'asc',
        },
      },
    },
  });
}

async function findById(id) {
  const vehicle = await prisma.vehicle.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: {
      images: {
        orderBy: {
          sortOrder: 'asc',
        },
      },
      leads: true,
      sales: true,
    },
  });

  if (!vehicle) {
    const error = new Error('Vehicle not found');
    error.statusCode = 404;
    throw error;
  }

  return vehicle;
}

async function create(data) {
  return prisma.vehicle.create({
    data: {
      brand: data.brand,
      model: data.model,
      year: data.year,
      price: data.price,
      mileage: data.mileage,
      status: data.status,
      description: data.description,
      mainImageUrl: data.mainImageUrl,
      isFeatured: data.isFeatured,
      promotionTag: data.promotionTag,
      publishedAt: new Date(),
      soldAt: data.status === 'SOLD' ? new Date() : null,
    },
  });
}

async function update(id, data) {
  const currentVehicle = await findById(id);

  const updateData = {
    ...data,
  };

  if (data.status === 'SOLD') {
    updateData.soldAt = new Date();
  }

  if (data.status && data.status !== 'SOLD') {
    updateData.soldAt = null;
  }

  const updatedVehicle = await prisma.vehicle.update({
    where: { id },
    data: updateData,
  });

  if (data.status && currentVehicle.status !== data.status) {
    if (data.status === 'RESERVED') {
      await notificationsService.createVehicleReservedNotification(updatedVehicle);
    }

    if (data.status === 'SOLD') {
      await notificationsService.createVehicleSoldNotification(updatedVehicle);
    }
  }

  return updatedVehicle;
}

async function updateStatus(id, status) {
  const currentVehicle = await findById(id);

  const updatedVehicle = await prisma.vehicle.update({
    where: { id },
    data: {
      status,
      soldAt: status === 'SOLD' ? new Date() : null,
    },
  });

  if (currentVehicle.status !== status) {
    if (status === 'RESERVED') {
      await notificationsService.createVehicleReservedNotification(updatedVehicle);
    }

    if (status === 'SOLD') {
      await notificationsService.createVehicleSoldNotification(updatedVehicle);
    }
  }

  return updatedVehicle;
}

async function remove(id) {
  await findById(id);

  return prisma.vehicle.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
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