const prisma = require('../../config/prisma');

function buildScheduledAt(date, time) {
  const scheduledAt = new Date(`${date}T${time}:00`);

  if (Number.isNaN(scheduledAt.getTime())) {
    const error = new Error('Invalid date or time');
    error.statusCode = 400;
    throw error;
  }

  return scheduledAt;
}

function buildTestDriveWhere({ search, status, vehicleId, date }) {
  const where = {
    deletedAt: null,
  };

  if (status) {
    where.status = status;
  }

  if (vehicleId) {
    where.vehicleId = Number(vehicleId);
  }

  if (date) {
    const startDate = new Date(`${date}T00:00:00`);
    const endDate = new Date(`${date}T00:00:00`);

    endDate.setDate(endDate.getDate() + 1);

    where.scheduledAt = {
      gte: startDate,
      lt: endDate,
    };
  }

  if (search) {
    where.OR = [
      {
        customerName: {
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

async function validateVehicleExists(vehicleId) {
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

  return vehicle;
}

async function findAll({ search, status, vehicleId, date }) {
  const where = buildTestDriveWhere({
    search,
    status,
    vehicleId,
    date,
  });

  return prisma.testDrive.findMany({
    where,
    orderBy: {
      scheduledAt: 'asc',
    },
    include: {
      vehicle: true,
    },
  });
}

async function findById(id) {
  const testDrive = await prisma.testDrive.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: {
      vehicle: true,
    },
  });

  if (!testDrive) {
    const error = new Error('Test drive not found');
    error.statusCode = 404;
    throw error;
  }

  return testDrive;
}

async function create(data) {
  await validateVehicleExists(data.vehicleId);

  const scheduledAt = buildScheduledAt(data.date, data.time);

  return prisma.testDrive.create({
    data: {
      customerName: data.customerName,
      phone: data.phone,
      email: data.email,
      vehicleId: data.vehicleId,
      scheduledAt,
      status: data.status,
      notes: data.notes,
    },
    include: {
      vehicle: true,
    },
  });
}

async function update(id, data) {
  const currentTestDrive = await findById(id);

  if (data.vehicleId) {
    await validateVehicleExists(data.vehicleId);
  }

  const updateData = {
    customerName: data.customerName,
    phone: data.phone,
    email: data.email,
    vehicleId: data.vehicleId,
    status: data.status,
    notes: data.notes,
  };

  Object.keys(updateData).forEach((key) => {
    if (updateData[key] === undefined) {
      delete updateData[key];
    }
  });

  if (data.date || data.time) {
    const currentDate = currentTestDrive.scheduledAt.toISOString().slice(0, 10);
    const currentTime = currentTestDrive.scheduledAt.toISOString().slice(11, 16);

    updateData.scheduledAt = buildScheduledAt(
      data.date || currentDate,
      data.time || currentTime
    );
  }

  return prisma.testDrive.update({
    where: {
      id,
    },
    data: updateData,
    include: {
      vehicle: true,
    },
  });
}

async function updateStatus(id, status) {
  await findById(id);

  return prisma.testDrive.update({
    where: {
      id,
    },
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

  await prisma.testDrive.update({
    where: {
      id,
    },
    data: {
      deletedAt: new Date(),
    },
  });

  return {
    message: 'Test drive deleted successfully',
  };
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  updateStatus,
  remove,
};