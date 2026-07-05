const { z } = require("zod");

const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3)
    .max(20),

  email: z
    .string()
    .email(),

  password: z
    .string()
    .min(8)
    .regex(/[A-Z]/)
    .regex(/[a-z]/)
    .regex(/[0-9]/),
});

const loginSchema = z.object({
  email: z.string().email(),

  password: z.string().min(8),
});

module.exports = {
  registerSchema,
  loginSchema,
};