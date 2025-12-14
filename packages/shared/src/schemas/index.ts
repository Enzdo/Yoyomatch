// ===========================================
// YOYOMATCH - Zod Validation Schemas
// ===========================================

import { z } from 'zod'
import { Gender, LookingFor, SubscriptionType, MatchResponseType, PaymentType } from '../types'

// ===========================================
// AUTH SCHEMAS
// ===========================================

export const signupSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
})

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
})

export const verifyEmailSchema = z.object({
  token: z.string().min(1, 'Token requis'),
})

export const forgotPasswordSchema = z.object({
  email: z.string().email('Email invalide'),
})

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token requis'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
})

// ===========================================
// PROFILE SCHEMAS
// ===========================================

const profileBaseSchema = z.object({
  firstName: z.string().min(2, 'Prénom trop court').max(50, 'Prénom trop long'),
  birthDate: z.string().refine((date) => {
    const age = Math.floor((Date.now() - new Date(date).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
    return age >= 18
  }, 'Vous devez avoir au moins 18 ans'),
  gender: z.nativeEnum(Gender),
  lookingFor: z.nativeEnum(LookingFor),
  genderPreference: z.array(z.nativeEnum(Gender)).min(1, 'Sélectionnez au moins une préférence'),
  ageRangeMin: z.number().min(18).max(99),
  ageRangeMax: z.number().min(18).max(99),
  city: z.string().min(2, 'Ville requise'),
  country: z.string().min(2, 'Pays requis'),
  bio: z.string().max(500, 'Bio trop longue').optional(),
  socialLinks: z.object({
    instagram: z.string().optional(),
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    tiktok: z.string().optional(),
    snapchat: z.string().optional(),
    website: z.string().optional(),
  }).optional(),
  photos: z.array(z.string()).optional(),
})

export const createProfileSchema = profileBaseSchema.refine((data) => data.ageRangeMin <= data.ageRangeMax, {
  message: "L'âge minimum doit être inférieur à l'âge maximum",
  path: ['ageRangeMin'],
})

export const updateProfileSchema = profileBaseSchema.partial()

// ===========================================
// QUIZ SCHEMAS
// ===========================================

export const quizAnswerSchema = z.object({
  questionId: z.string().min(1),
  optionId: z.string().min(1),
})

export const submitQuizSchema = z.object({
  answers: z.array(quizAnswerSchema).min(1, 'Répondez à au moins une question'),
})

// ===========================================
// MATCH SCHEMAS
// ===========================================

export const matchResponseSchema = z.object({
  matchId: z.string().uuid(),
  response: z.nativeEnum(MatchResponseType),
  reason: z.string().max(500).optional(), // Only for rejections
})

// ===========================================
// PAYMENT SCHEMAS
// ===========================================

export const createPaymentSessionSchema = z.object({
  type: z.nativeEnum(PaymentType),
  subscriptionType: z.nativeEnum(SubscriptionType).optional(), // Required for subscription type
  matchId: z.string().uuid().optional(), // Required for hotel upsell
  question: z.string().max(1000).optional(), // Required for advice
})

export const stripeWebhookSchema = z.object({
  type: z.string(),
  data: z.object({
    object: z.record(z.unknown()),
  }),
})

// ===========================================
// INFERRED TYPES FROM SCHEMAS
// ===========================================

export type SignupInput = z.infer<typeof signupSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type CreateProfileInput = z.infer<typeof createProfileSchema>
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
export type QuizAnswerInput = z.infer<typeof quizAnswerSchema>
export type SubmitQuizInput = z.infer<typeof submitQuizSchema>
export type MatchResponseInput = z.infer<typeof matchResponseSchema>
export type CreatePaymentSessionInput = z.infer<typeof createPaymentSessionSchema>
