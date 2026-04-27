const prisma = require('../../config/prisma');
const { hashPassword } = require('../../utils/password');

function sanitizeUser(user) {
  if (!user) return null;

  const { passwordHash, ...safeUser } = user;

  return safeUser;
}

async function findAll() {
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return users.map(sanitizeUser);
}

async function findById(id) {
  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return sanitizeUser(user);
}

async function create(data) {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    const error = new Error('Email is already in use');
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      passwordHash,
      role: data.role,
      avatarUrl: data.avatarUrl,
      isActive: data.isActive,
    },
  });

  return sanitizeUser(user);
}

async function update(id, data) {
  await findById(id);

  if (data.email) {
    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser && existingUser.id !== id) {
      const error = new Error('Email is already in use');
      error.statusCode = 409;
      throw error;
    }
  }

  const updateData = {
    ...data,
  };

  if (data.password) {
    updateData.passwordHash = await hashPassword(data.password);
    delete updateData.password;
  }

  const user = await prisma.user.update({
    where: { id },
    data: updateData,
  });

  return sanitizeUser(user);
}

async function updateStatus(id, isActive) {
  await findById(id);

  const user = await prisma.user.update({
    where: { id },
    data: {
      isActive,
    },
  });

  return sanitizeUser(user);
}

async function remove(id) {
  await findById(id);

  await prisma.user.delete({
    where: { id },
  });

  return {
    message: 'User deleted successfully',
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