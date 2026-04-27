const prisma = require('../config/prisma');
const { hashPassword } = require('../utils/password');

async function main() {
  const email = 'admin@demo.com';
  const password = 'admin123';

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    console.log('Admin user already exists');
    return;
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      fullName: 'Administrador Demo',
      email,
      passwordHash,
      role: 'ADMIN',
      isActive: true,
    },
  });

  console.log('Admin user created successfully');
  console.log({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  });
  console.log('Password:', password);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });