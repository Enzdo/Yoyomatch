import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Payment from '#models/payment'

// Stripe is not configured yet - will be enabled when keys are set
// import Stripe from 'stripe'
// import env from '#start/env'

export default class PaymentController {
  /**
   * POST /payment/create-session
   * Create Stripe checkout session
   */
  async createSession({ request, response, session }: HttpContext) {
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
        error: { code: 'UNAUTHORIZED', message: 'Utilisateur non trouvé' },
      })
    }

    const body = request.body()
    const type = body.type // 'one_match' or 'one_night'

    // TODO: Implement Stripe when keys are configured
    // For now, simulate subscription activation for demo
    if (type === 'one_match' || type === 'one_night') {
      user.subscriptionType = type
      user.subscriptionActive = true
      await user.save()

      return response.ok({
        success: true,
        data: {
          message: 'Abonnement activé (mode démo)',
          // In production, this would return a Stripe checkout URL
          // url: session.url,
        },
      })
    }

    return response.badRequest({
      success: false,
      error: { code: 'INVALID_TYPE', message: 'Type d\'abonnement invalide' },
    })
  }

  /**
   * POST /payment/webhook
   * Handle Stripe webhooks (disabled until Stripe is configured)
   */
  async webhook({ response }: HttpContext) {
    // TODO: Implement when Stripe is configured
    return response.ok({ received: true, message: 'Webhook disabled in demo mode' })
  }

  /**
   * GET /payment/history
   * Get user's payment history
   */
  async history({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const payments = await Payment.query()
      .where('userId', userId)
      .orderBy('createdAt', 'desc')
      .limit(20)

    return response.ok({
      success: true,
      data: payments.map((p) => ({
        id: p.id,
        type: p.type,
        amount: p.amount,
        currency: p.currency,
        status: p.status,
        createdAt: p.createdAt,
      })),
    })
  }
}
