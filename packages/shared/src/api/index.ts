// ===========================================
// YOYOMATCH - API Contract
// ===========================================

import type {
  ApiResponse,
  AuthTokens,
  AuthUser,
  Profile,
  QuizQuestion,
  Match,
  MatchReveal,
  Payment,
} from '../types'

import type {
  SignupInput,
  LoginInput,
  VerifyEmailInput,
  CreateProfileInput,
  UpdateProfileInput,
  SubmitQuizInput,
  MatchResponseInput,
  CreatePaymentSessionInput,
} from '../schemas'

// ===========================================
// API ENDPOINTS
// ===========================================

export const API_ENDPOINTS = {
  // Auth
  AUTH_SIGNUP: '/auth/signup',
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_VERIFY: '/auth/verify',
  AUTH_FORGOT_PASSWORD: '/auth/forgot-password',
  AUTH_RESET_PASSWORD: '/auth/reset-password',
  AUTH_ME: '/auth/me',
  AUTH_REFRESH: '/auth/refresh',

  // Profile
  PROFILE: '/profile',
  PROFILE_PHOTO: '/profile/photo',

  // Quiz
  QUIZ_QUESTIONS: '/quiz/questions',
  QUIZ_SUBMIT: '/quiz/submit',
  QUIZ_RESULTS: '/quiz/results',

  // Match
  MATCH_CURRENT: '/match/current',
  MATCH_RESPOND: '/match/respond',
  MATCH_HISTORY: '/match/history',
  MATCH_REVEAL: '/match/:matchId/reveal',

  // Payment
  PAYMENT_CREATE_SESSION: '/payment/create-session',
  PAYMENT_WEBHOOK: '/payment/webhook',
  PAYMENT_HISTORY: '/payment/history',

  // Upsells
  UPSELL_HOTEL: '/upsell/hotel',
  UPSELL_ADVICE: '/upsell/advice',
} as const

// ===========================================
// REQUEST/RESPONSE TYPES BY ENDPOINT
// ===========================================

// Auth
export interface SignupRequest extends SignupInput {}
export interface SignupResponse extends ApiResponse<{ message: string }> {}

export interface LoginRequest extends LoginInput {}
export interface LoginResponse extends ApiResponse<AuthTokens & { user: AuthUser }> {}

export interface VerifyEmailRequest extends VerifyEmailInput {}
export interface VerifyEmailResponse extends ApiResponse<{ message: string }> {}

export interface MeResponse extends ApiResponse<AuthUser> {}

// Profile
export interface CreateProfileRequest extends CreateProfileInput {}
export interface CreateProfileResponse extends ApiResponse<Profile> {}

export interface UpdateProfileRequest extends UpdateProfileInput {}
export interface UpdateProfileResponse extends ApiResponse<Profile> {}

export interface GetProfileResponse extends ApiResponse<Profile> {}

// Quiz
export interface GetQuizQuestionsResponse extends ApiResponse<QuizQuestion[]> {}

export interface SubmitQuizRequest extends SubmitQuizInput {}
export interface SubmitQuizResponse extends ApiResponse<{ 
  message: string
  scores: Record<string, number>
}> {}

// Match
export interface GetCurrentMatchResponse extends ApiResponse<Match | null> {}

export interface RespondToMatchRequest extends MatchResponseInput {}
export interface RespondToMatchResponse extends ApiResponse<{
  status: 'waiting' | 'matched' | 'rejected'
  reveal?: MatchReveal
}> {}

export interface GetMatchHistoryResponse extends ApiResponse<Match[]> {}

export interface GetMatchRevealResponse extends ApiResponse<MatchReveal> {}

// Payment
export interface CreatePaymentSessionRequest extends CreatePaymentSessionInput {}
export interface CreatePaymentSessionResponse extends ApiResponse<{
  sessionId: string
  url: string
}> {}

export interface GetPaymentHistoryResponse extends ApiResponse<Payment[]> {}

// ===========================================
// API ERROR CODES
// ===========================================

export const API_ERROR_CODES = {
  // Auth errors
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  EMAIL_NOT_VERIFIED: 'EMAIL_NOT_VERIFIED',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  INVALID_TOKEN: 'INVALID_TOKEN',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',

  // Profile errors
  PROFILE_NOT_FOUND: 'PROFILE_NOT_FOUND',
  PROFILE_ALREADY_EXISTS: 'PROFILE_ALREADY_EXISTS',

  // Quiz errors
  QUIZ_NOT_COMPLETED: 'QUIZ_NOT_COMPLETED',
  QUIZ_ALREADY_COMPLETED: 'QUIZ_ALREADY_COMPLETED',

  // Match errors
  NO_ACTIVE_MATCH: 'NO_ACTIVE_MATCH',
  MATCH_ALREADY_RESPONDED: 'MATCH_ALREADY_RESPONDED',
  MATCH_EXPIRED: 'MATCH_EXPIRED',

  // Payment errors
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  SUBSCRIPTION_REQUIRED: 'SUBSCRIPTION_REQUIRED',
  SUBSCRIPTION_INACTIVE: 'SUBSCRIPTION_INACTIVE',

  // General errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
} as const

export type ApiErrorCode = typeof API_ERROR_CODES[keyof typeof API_ERROR_CODES]

// ===========================================
// HELPER FUNCTIONS
// ===========================================

export function buildUrl(endpoint: string, params?: Record<string, string>): string {
  let url = endpoint
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, value)
    })
  }
  return url
}
