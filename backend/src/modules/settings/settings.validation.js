const { z } = require('zod');

const updateSettingsSchema = z.object({
  dealershipName: z
    .string()
    .min(1, 'Dealership name is required'),

  whatsapp: z
    .string()
    .min(1, 'WhatsApp is required'),

  address: z
    .string()
    .optional()
    .nullable(),

  province: z
    .string()
    .optional()
    .nullable(),

  logoUrl: z
    .string()
    .url('Invalid logo URL')
    .optional()
    .nullable(),

  primaryColor: z
    .string()
    .optional()
    .nullable(),

  currency: z
    .string()
    .min(1, 'Currency is required')
    .default('USD'),
});

module.exports = {
  updateSettingsSchema,
};