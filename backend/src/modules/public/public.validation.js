const { z } = require('zod');

const createPublicLeadSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email format').optional().nullable(),
  vehicleId: z.coerce
    .number()
    .int('Vehicle ID must be an integer')
    .positive('Vehicle ID must be positive')
    .optional()
    .nullable(),
  message: z.string().optional().nullable(),
});

const createPublicTestDriveSchema = z.object({
  customerName: z.string().min(1, 'Customer name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email format').optional().nullable(),
  vehicleId: z.coerce
    .number()
    .int('Vehicle ID must be an integer')
    .positive('Vehicle ID must be positive'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  notes: z.string().optional().nullable(),
});

module.exports = {
  createPublicLeadSchema,
  createPublicTestDriveSchema,
};
