import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { signupSchema, loginSchema, verifyEmailSchema } from '@yoyomatch/shared'
import { randomBytes } from 'node:crypto'

export default class AuthController {
  /**
   * POST /auth/signup
   * Register a new user
   */
  async signup({ request, response, session }: HttpContext) {
    const body = request.body()
    const result = signupSchema.safeParse(body)
    
    if (!result.success) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Erreur de validation', details: result.error.flatten() },
      })
    }
    
    const data = result.data

    // Check if user already exists
    const existingUser = await User.findBy('email', data.email)
    if (existingUser) {
      return response.conflict({
        success: false,
        error: { code: 'EMAIL_ALREADY_EXISTS', message: 'Cet email est déjà utilisé' },
      })
    }

    // Create user with verification token
    const verificationToken = randomBytes(32).toString('hex')
    const user = await User.create({
      email: data.email,
      password: data.password,
      emailVerified: true, // Skip email verification for now
      emailVerificationToken: verificationToken,
      subscriptionActive: false,
    })

    // TODO: Send verification email when mail is configured

    // Auto-login after signup since email verification is skipped
    session.put('userId', user.id)

    return response.created({
      success: true,
      data: {
        message: 'Compte créé avec succès !',
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          subscriptionType: user.subscriptionType,
          subscriptionActive: user.subscriptionActive,
        },
      },
    })
  }

  /**
   * POST /auth/login
   * Authenticate user
   */
  async login({ request, response, session }: HttpContext) {
    const body = request.body()
    const result = loginSchema.safeParse(body)
    
    if (!result.success) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Erreur de validation', details: result.error.flatten() },
      })
    }
    
    const { email, password } = result.data

    try {
      const user = await User.verifyCredentials(email, password)

      if (!user.emailVerified) {
        return response.forbidden({
          success: false,
          error: { code: 'EMAIL_NOT_VERIFIED', message: 'Veuillez vérifier votre email' },
        })
      }

      // Store user ID in session
      session.put('userId', user.id)

      return response.ok({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            subscriptionType: user.subscriptionType,
            subscriptionActive: user.subscriptionActive,
          },
        },
      })
    } catch {
      return response.unauthorized({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Email ou mot de passe incorrect' },
      })
    }
  }

  /**
   * POST /auth/logout
   * Logout user
   */
  async logout({ response, session }: HttpContext) {
    session.clear()
    return response.ok({ success: true, data: { message: 'Déconnexion réussie' } })
  }

  /**
   * POST /auth/verify
   * Verify email with token
   */
  async verify({ request, response }: HttpContext) {
    const body = request.body()
    const result = verifyEmailSchema.safeParse(body)
    
    if (!result.success) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Token requis' },
      })
    }

    const user = await User.findBy('emailVerificationToken', result.data.token)
    if (!user) {
      return response.badRequest({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Token invalide ou expiré' },
      })
    }

    user.emailVerified = true
    user.emailVerificationToken = null
    await user.save()

    return response.ok({
      success: true,
      data: { message: 'Email vérifié avec succès' },
    })
  }

  /**
   * GET /auth/me
   * Get current authenticated user
   */
  async me({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const user = await User.find(userId)
    if (!user) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    await user.load('profile')
    const quizAnswers = await user.related('quizAnswers').query()
    const hasCompletedQuiz = quizAnswers.length > 0

    return response.ok({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: user.profile || null,
        hasCompletedQuiz,
        subscriptionType: user.subscriptionType,
        subscriptionActive: user.subscriptionActive,
      },
    })
  }

  /**
   * POST /auth/forgot-password
   * Send password reset email
   */
  async forgotPassword({ request, response }: HttpContext) {
    const { email } = request.only(['email'])

    const user = await User.findBy('email', email)
    if (user) {
      const resetToken = randomBytes(32).toString('hex')
      user.passwordResetToken = resetToken
      await user.save()
      // TODO: Send email when mail is configured
    }

    // Always return success to prevent email enumeration
    return response.ok({
      success: true,
      data: { message: 'Si cet email existe, un lien de réinitialisation a été envoyé.' },
    })
  }

  /**
   * POST /auth/reset-password
   * Reset password with token
   */
  async resetPassword({ request, response }: HttpContext) {
    const { token, password } = request.only(['token', 'password'])

    const user = await User.findBy('passwordResetToken', token)
    if (!user) {
      return response.badRequest({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Token invalide ou expiré' },
      })
    }

    user.password = password
    user.passwordResetToken = null
    await user.save()

    return response.ok({
      success: true,
      data: { message: 'Mot de passe réinitialisé avec succès' },
    })
  }

  /**
   * POST /auth/refresh
   * Refresh session
   */
  async refresh({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (userId) {
      return response.ok({ success: true, data: { authenticated: true } })
    }
    return response.unauthorized({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
    })
  }
}
