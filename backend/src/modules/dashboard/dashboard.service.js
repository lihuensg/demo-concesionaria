const prisma = require('../../config/prisma');

function getCurrentMonthRange() {
  const now = new Date();

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  return {
    startOfMonth,
    startOfNextMonth,
  };
}

async function getSummary() {
  const { startOfMonth, startOfNextMonth } = getCurrentMonthRange();

  const publishedVehicles = await prisma.vehicle.count({
    where: {
      deletedAt: null,
      publishedAt: {
        not: null,
      },
    },
  });

  const monthlySales = await prisma.sale.count({
    where: {
      saleDate: {
        gte: startOfMonth,
        lt: startOfNextMonth,
      },
    },
  });

  const monthlyInquiries = await prisma.lead.count({
    where: {
      createdAt: {
        gte: startOfMonth,
        lt: startOfNextMonth,
      },
    },
  });

  const activeLeads = await prisma.lead.count({
    where: {
      status: {
        in: ['NEW', 'CONTACTED', 'NEGOTIATION'],
      },
    },
  });

  return {
    publishedVehicles,
    monthlySales,
    monthlyInquiries,
    activeLeads,
  };
}

async function getRecentLeads(limit = 5) {
  return prisma.lead.findMany({
    take: Number(limit),
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      vehicle: true,
    },
  });
}

function getWeekOfMonth(date) {
  const day = date.getDate();

  if (day <= 7) return 1;
  if (day <= 14) return 2;
  if (day <= 21) return 3;
  if (day <= 28) return 4;

  return 5;
}

async function getSalesByWeek() {
  const { startOfMonth, startOfNextMonth } = getCurrentMonthRange();

  const sales = await prisma.sale.findMany({
    where: {
      saleDate: {
        gte: startOfMonth,
        lt: startOfNextMonth,
      },
    },
    select: {
      id: true,
      saleDate: true,
    },
  });

  const salesByWeek = [
    {
      week: 'Semana 1',
      sales: 0,
    },
    {
      week: 'Semana 2',
      sales: 0,
    },
    {
      week: 'Semana 3',
      sales: 0,
    },
    {
      week: 'Semana 4',
      sales: 0,
    },
    {
      week: 'Semana 5',
      sales: 0,
    },
  ];

  sales.forEach((sale) => {
    const week = getWeekOfMonth(sale.saleDate);
    salesByWeek[week - 1].sales += 1;
  });

  return salesByWeek;
}

module.exports = {
  getSummary,
  getRecentLeads,
  getSalesByWeek,
};