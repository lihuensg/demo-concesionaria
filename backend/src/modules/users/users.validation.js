const { z } = require('zod');

const userRoleEnum = z.enum(['ADMIN', 'SELLER', 'VIEWER']);

const createUserSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required'),

  email: z
    .string()
    .email('Invalid email format'),

  password: z
    .string()
    .min(6, 'Password must have at least 6 characters'),

  role: userRoleEnum.default('SELLER'),

  avatarUrl: z
    .string()
    .url('Invalid avatar URL')
    .optional()
    .nullable(),

  isActive: z
    .coerce
    .boolean()
    .default(true),
});

const updateUserSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .optional(),

  email: z
    .string()
    .email('Invalid email format')
    .optional(),

  password: z
    .string()
    .min(6, 'Password must have at least 6 characters')
    .optional(),

  role: userRoleEnum.optional(),

  avatarUrl: z
    .string()
    .url('Invalid avatar URL')
    .optional()
    .nullable(),

  isActive: z
    .coerce
    .boolean()
    .optional(),
});

const updateUserStatusSchema = z.object({
  isActive: z.coerce.boolean(),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  updateUserStatusSchema,
};