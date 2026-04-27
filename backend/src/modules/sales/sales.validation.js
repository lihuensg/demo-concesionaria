const { z } = require('zod');

const createSaleSchema = z.object({
  vehicleId: z.coerce
    .number()
    .int('Vehicle ID must be an integer')
    .positive('Vehicle ID must be positive'),

  leadId: z.coerce
    .number()
    .int('Lead ID must be an integer')
    .positive('Lead ID must be positive')
    .optional()
    .nullable(),

  finalPrice: z.coerce
    .number()
    .positive('Final price must be greater than 0'),

  notes: z.string().optional().nullable(),
});

module.exports = {
  createSaleSchema,
};