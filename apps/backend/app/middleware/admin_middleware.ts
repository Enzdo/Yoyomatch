import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import User from '#models/user'

export default class AdminMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const userId = ctx.session.get('userId')
    
    if (!userId) {
      console.log('AdminMiddleware: No userId in session')
      return ctx.response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' }
      })
    }

    const user = await User.find(userId)
    
    if (!user || user.role !== 'admin') {
      console.log(`AdminMiddleware: Access denied for user ${userId} (role: ${user?.role})`)
      return ctx.response.forbidden({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Accès réservé aux administrateurs' }
      })
    }

    return next()
  }
}
