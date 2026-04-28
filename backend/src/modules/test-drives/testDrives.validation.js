const { z } = require('zod');

const testDriveStatusEnum = z.enum([
  'PENDING_CONFIRMATION',
  'PENDING_VISIT',
  'ABSENT',
  'CANCELLED',
  'COMPLETED',
]);

const createTestDriveSchema = z.object({
  customerName: z
    .string()
    .min(1, 'Customer name is required'),

  phone: z
    .string()
    .min(1, 'Phone is required'),

  email: z
    .string()
    .email('Invalid email format')
    .optional()
    .nullable(),

  vehicleId: z.coerce
    .number()
    .int('Vehicle ID must be an integer')
    .positive('Vehicle ID must be positive'),

  date: z
    .string()
    .min(1, 'Date is required'),

  time: z
    .string()
    .min(1, 'Time is required'),

  status: testDriveStatusEnum.default('PENDING_CONFIRMATION'),

  notes: z
    .string()
    .optional()
    .nullable(),
});

const updateTestDriveSchema = z.object({
  customerName: z
    .string()
    .min(1, 'Customer name is required')
    .optional(),

  phone: z
    .string()
    .min(1, 'Phone is required')
    .optional(),

  email: z
    .string()
    .email('Invalid email format')
    .optional()
    .nullable(),

  vehicleId: z.coerce
    .number()
    .int('Vehicle ID must be an integer')
    .positive('Vehicle ID must be positive')
    .optional(),

  date: z
    .string()
    .optional(),

  time: z
    .string()
    .optional(),

  status: testDriveStatusEnum.optional(),

  notes: z
    .string()
    .optional()
    .nullable(),
});

const updateTestDriveStatusSchema = z.object({
  status: testDriveStatusEnum,
});

module.exports = {
  createTestDriveSchema,
  updateTestDriveSchema,
  updateTestDriveStatusSchema,
};