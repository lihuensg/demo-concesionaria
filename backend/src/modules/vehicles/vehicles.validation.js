const { z } = require('zod');

const vehicleStatusEnum = z.enum(['AVAILABLE', 'RESERVED', 'SOLD']);

const promotionTagEnum = z.enum([
  'NONE',
  'OPPORTUNITY',
  'NEW_ARRIVAL',
  'OFFER',
  'PREMIUM',
]);

const createVehicleSchema = z.object({
  brand: z.string().min(1, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.coerce
    .number()
    .int('Year must be an integer')
    .min(1900, 'Year must be valid'),
  price: z.coerce
    .number()
    .positive('Price must be greater than 0'),
  mileage: z.coerce
    .number()
    .int('Mileage must be an integer')
    .min(0, 'Mileage cannot be negative')
    .default(0),
  status: vehicleStatusEnum.default('AVAILABLE'),
  description: z.string().optional().nullable(),
  mainImageUrl: z.string().url('Invalid image URL').optional().nullable(),
  isFeatured: z.coerce.boolean().default(false),
  promotionTag: promotionTagEnum.default('NONE'),
});

const updateVehicleSchema = createVehicleSchema.partial();

const updateVehicleStatusSchema = z.object({
  status: vehicleStatusEnum,
});

module.exports = {
  createVehicleSchema,
  updateVehicleSchema,
  updateVehicleStatusSchema,
};