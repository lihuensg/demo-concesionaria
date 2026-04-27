const { z } = require('zod');

const createVehicleImageSchema = z.object({
  imageUrl: z
    .string({
      required_error: 'Image URL is required',
    })
    .url('Invalid image URL'),

  isMain: z.coerce
    .boolean()
    .default(false),

  sortOrder: z.coerce
    .number()
    .int('Sort order must be an integer')
    .min(0, 'Sort order cannot be negative')
    .default(0),
});

const updateImageOrderSchema = z.object({
  sortOrder: z.coerce
    .number()
    .int('Sort order must be an integer')
    .min(0, 'Sort order cannot be negative'),
});

module.exports = {
  createVehicleImageSchema,
  updateImageOrderSchema,
};