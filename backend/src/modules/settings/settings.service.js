const prisma = require('../../config/prisma');

async function getSettings() {
  let settings = await prisma.settings.findFirst({
    orderBy: {
      id: 'asc',
    },
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        dealershipName: 'Demo Concesionaria',
        whatsapp: '+5490000000000',
        address: '',
        province: '',
        currency: 'USD',
      },
    });
  }

  return settings;
}

async function updateSettings(data) {
  const currentSettings = await getSettings();

  return prisma.settings.update({
    where: {
      id: currentSettings.id,
    },
    data: {
      dealershipName: data.dealershipName,
      whatsapp: data.whatsapp,
      address: data.address,
      province: data.province,
      logoUrl: data.logoUrl,
      primaryColor: data.primaryColor,
      currency: data.currency,
    },
  });
}

module.exports = {
  getSettings,
  updateSettings,
};