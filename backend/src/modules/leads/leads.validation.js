const { z } = require('zod');

const leadStatusEnum = z.enum([
  'NEW',
  'CONTACTED',
  'NEGOTIATION',
  'CLOSED',
]);

const createLeadSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),

  phone: z.string().min(1, 'Phone is required'),

  email: z
    .string()
    .email('Invalid email format')
    .optional()
    .nullable(),

  vehicleId: z.coerce
    .number()
    .int('Vehicle ID must be an integer')
    .positive('Vehicle ID must be positive')
    .optional()
    .nullable(),

  message: z.string().optional().nullable(),

  status: leadStatusEnum.default('NEW'),
});

const updateLeadSchema = createLeadSchema.partial();

const updateLeadStatusSchema = z.object({
  status: leadStatusEnum,
});

module.exports = {
  createLeadSchema,
  updateLeadSchema,
  updateLeadStatusSchema,
};