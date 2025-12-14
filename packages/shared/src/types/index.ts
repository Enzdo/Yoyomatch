// ===========================================
// YOYOMATCH - Shared Types
// ===========================================

// ===========================================
// ENUMS
// ===========================================

export enum SubscriptionType {
  ONE_MATCH = 'one_match',      // 1 session per month
  ONE_NIGHT = 'one_night',      // 1 session every 2 weeks
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  NON_BINARY = 'non_binary',
  OTHER = 'other',
}

export enum LookingFor {
  LOVE = 'love',                // Long-term relationship
  CASUAL = 'casual',            // One night / casual
  BOTH = 'both',
}

export enum MatchStatus {
  PENDING = 'pending',          // Waiting for both to respond
  ACCEPTED = 'accepted',        // Both accepted
  REJECTED = 'rejected',        // At least one rejected
  EXPIRED = 'expired',          // No response in time
}

export enum MatchResponseType {
  ACCEPT = 'accept',
  REJECT = 'reject',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum PaymentType {
  SUBSCRIPTION = 'subscription',
  HOTEL_UPSELL = 'hotel_upsell',
  EMAIL_ADVICE = 'email_advice',
  CALL_ADVICE = 'call_advice',
}

export enum SessionStatus {
  SCHEDULED = 'scheduled',
  MATCHING = 'matching',
  COMPLETED = 'completed',
}

// ===========================================
// USER & PROFILE
// ===========================================

export interface User {
  id: string
  email: string
  emailVerified: boolean
  subscriptionType: SubscriptionType | null
  subscriptionActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Profile {
  id: string
  userId: string
  firstName: string
  birthDate: Date
  gender: Gender
  lookingFor: LookingFor
  genderPreference: Gender[]
  ageRangeMin: number
  ageRangeMax: number
  city: string
  country: string
  bio: string | null
  photoUrl: string | null
  photos: string[]
  socialLinks: {
    instagram?: string
    twitter?: string
    linkedin?: string
    tiktok?: string
    snapchat?: string
    website?: string
  }
  createdAt: Date
  updatedAt: Date
}

// ===========================================
// QUIZ & ANSWERS
// ===========================================

export interface QuizQuestion {
  id: string
  category: string
  question: string
  options: QuizOption[]
  weight: number
}

export interface QuizOption {
  id: string
  text: string
  value: number
}

export interface QuizAnswer {
  id: string
  userId: string
  questionId: string
  optionId: string
  value: number
  createdAt: Date
}

export interface UserQuizResult {
  userId: string
  completedAt: Date
  scores: Record<string, number>  // category -> score
}

// ===========================================
// MATCHING
// ===========================================

export interface Match {
  id: string
  sessionId: string
  user1Id: string
  user2Id: string
  compatibilityScore: number
  status: MatchStatus
  user1Response: MatchResponseType | null
  user2Response: MatchResponseType | null
  user1RespondedAt: Date | null
  user2RespondedAt: Date | null
  isSecondRound: boolean
  revealedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface MatchSession {
  id: string
  subscriptionType: SubscriptionType
  status: SessionStatus
  scheduledAt: Date
  startedAt: Date | null
  completedAt: Date | null
  createdAt: Date
}

export interface Refusal {
  id: string
  matchId: string
  userId: string
  reason: string | null
  createdAt: Date
}

// ===========================================
// PAYMENTS
// ===========================================

export interface Payment {
  id: string
  userId: string
  stripePaymentId: string
  stripeCustomerId: string
  type: PaymentType
  amount: number
  currency: string
  status: PaymentStatus
  metadata: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}

// ===========================================
// UPSELLS
// ===========================================

export interface HotelUpsell {
  id: string
  userId: string
  matchId: string
  paymentId: string
  hotelName: string | null
  checkInDate: Date | null
  status: 'pending' | 'booked' | 'completed' | 'cancelled'
  createdAt: Date
}

export interface AdviceRequest {
  id: string
  userId: string
  paymentId: string
  type: 'email' | 'call'
  question: string
  answer: string | null
  scheduledAt: Date | null
  completedAt: Date | null
  createdAt: Date
}

// ===========================================
// API RESPONSE TYPES
// ===========================================

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: ApiError
  meta?: ApiMeta
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, string[]>
}

export interface ApiMeta {
  page?: number
  perPage?: number
  total?: number
}

// ===========================================
// AUTH TYPES
// ===========================================

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresAt: Date
}

export interface AuthUser {
  id: string
  email: string
  role: 'user' | 'admin'
  profile: Profile | null
  hasCompletedQuiz: boolean
  subscriptionType: SubscriptionType | null
  subscriptionActive: boolean
}

// ===========================================
// MATCH REVEAL (after both accept)
// ===========================================

export interface MatchReveal {
  matchId: string
  partner: {
    firstName: string
    age: number
    city: string
    bio: string | null
    photoUrl: string | null
    email: string  // Only revealed after both accept
  }
  compatibilityScore: number
  compatibilityDetails: Record<string, number>
}
