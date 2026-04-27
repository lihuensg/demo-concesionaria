const prisma = require('../../config/prisma');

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

async function findAllByVehicle(vehicleId) {
  await validateVehicleExists(vehicleId);

  return prisma.vehicleImage.findMany({
    where: {
      vehicleId,
    },
    orderBy: [
      {
        isMain: 'desc',
      },
      {
        sortOrder: 'asc',
      },
      {
        createdAt: 'asc',
      },
    ],
  });
}

async function findImageById(imageId) {
  const image = await prisma.vehicleImage.findUnique({
    where: {
      id: imageId,
    },
    include: {
      vehicle: true,
    },
  });

  if (!image) {
    const error = new Error('Vehicle image not found');
    error.statusCode = 404;
    throw error;
  }

  return image;
}

async function create(vehicleId, data) {
  await validateVehicleExists(vehicleId);

  const existingImagesCount = await prisma.vehicleImage.count({
    where: {
      vehicleId,
    },
  });

  const shouldBeMain = data.isMain || existingImagesCount === 0;

  if (shouldBeMain) {
    await prisma.vehicleImage.updateMany({
      where: {
        vehicleId,
      },
      data: {
        isMain: false,
      },
    });
  }

  const image = await prisma.vehicleImage.create({
    data: {
      vehicleId,
      imageUrl: data.imageUrl,
      isMain: shouldBeMain,
      sortOrder: data.sortOrder,
    },
  });

  if (shouldBeMain) {
    await prisma.vehicle.update({
      where: {
        id: vehicleId,
      },
      data: {
        mainImageUrl: image.imageUrl,
      },
    });
  }

  return image;
}

async function setAsMain(imageId) {
  const image = await findImageById(imageId);

  await prisma.vehicleImage.updateMany({
    where: {
      vehicleId: image.vehicleId,
    },
    data: {
      isMain: false,
    },
  });

  const updatedImage = await prisma.vehicleImage.update({
    where: {
      id: imageId,
    },
    data: {
      isMain: true,
    },
  });

  await prisma.vehicle.update({
    where: {
      id: image.vehicleId,
    },
    data: {
      mainImageUrl: updatedImage.imageUrl,
    },
  });

  return updatedImage;
}

async function updateOrder(imageId, sortOrder) {
  await findImageById(imageId);

  return prisma.vehicleImage.update({
    where: {
      id: imageId,
    },
    data: {
      sortOrder,
    },
  });
}

async function remove(imageId) {
  const image = await findImageById(imageId);

  await prisma.vehicleImage.delete({
    where: {
      id: imageId,
    },
  });

  if (image.isMain) {
    const nextImage = await prisma.vehicleImage.findFirst({
      where: {
        vehicleId: image.vehicleId,
      },
      orderBy: [
        {
          sortOrder: 'asc',
        },
        {
          createdAt: 'asc',
        },
      ],
    });

    if (nextImage) {
      await prisma.vehicleImage.update({
        where: {
          id: nextImage.id,
        },
        data: {
          isMain: true,
        },
      });

      await prisma.vehicle.update({
        where: {
          id: image.vehicleId,
        },
        data: {
          mainImageUrl: nextImage.imageUrl,
        },
      });
    } else {
      await prisma.vehicle.update({
        where: {
          id: image.vehicleId,
        },
        data: {
          mainImageUrl: null,
        },
      });
    }
  }

  return {
    message: 'Vehicle image deleted successfully',
  };
}

module.exports = {
  findAllByVehicle,
  create,
  setAsMain,
  updateOrder,
  remove,
};