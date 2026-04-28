const express = require('express');
const cors = require('cors');

const env = require('./config/env');
const errorMiddleware = require('./middlewares/error.middleware');

const authRoutes = require('./modules/auth/auth.routes');
const vehicleRoutes = require('./modules/vehicles/vehicles.routes');
const leadRoutes = require('./modules/leads/leads.routes');
const notificationRoutes = require('./modules/notifications/notifications.routes');
const settingsRoutes = require('./modules/settings/settings.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');
const salesRoutes = require('./modules/sales/sales.routes');
const vehicleImageRoutes = require('./modules/vehicle-images/vehicleImages.routes');
const userRoutes = require('./modules/users/users.routes');
const testDriveRoutes = require('./modules/test-drives/testDrives.routes');
const publicRoutes = require('./modules/public/public.routes');

const app = express();

app.use(cors({
  origin: env.frontendUrl,
  credentials: true,
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Demo Concesionaria API',
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Demo Concesionaria API running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api', vehicleImageRoutes);
app.use('/api/users', userRoutes);
app.use('/api/test-drives', testDriveRoutes);
app.use('/api/public', publicRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

app.use(errorMiddleware);

module.exports = app;