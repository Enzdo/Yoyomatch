import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import User from '#models/user'

export default class AuthMiddleware {
  async handle({ session, response }: HttpContext, next: NextFn) {
    const userId = session.get('userId')
    
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    // Verify user exists
    const user = await User.find(userId)
    if (!user) {
      session.clear()
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    // Store user in request for controllers
    ;(session as any).user = user
    
    return next()
  }
}
