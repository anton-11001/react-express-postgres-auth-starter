import { z } from "zod";

import type { AuthTokenPayload } from "@/types/index.js";

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email().toLowerCase(),
    firstName: z.string().min(1).max(64),
    lastName: z.string().min(1).max(64),
    password: z.string().min(8).max(32),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email().toLowerCase(),
    password: z.string().min(1),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

export const refreshSchema = z.object({
  body: z
    .object({
      refreshToken: z.string().min(1).optional(),
    })
    .optional(),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

export const authTokenPayloadSchema = z.object({
  email: z.string(),
  sub: z.string(),
}) satisfies z.ZodType<AuthTokenPayload>;

export const logoutSchema = refreshSchema;

export type LoginInput = z.infer<typeof loginSchema>["body"];
export type RefreshInput = z.infer<typeof refreshSchema>["body"];
export type RegisterInput = z.infer<typeof registerSchema>["body"];
