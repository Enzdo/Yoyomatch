import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Match from '#models/match'
import Profile from '#models/profile'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

export default class AdminController {
  /**
   * GET /admin/stats
   * Get global application stats
   */
  async stats({ response }: HttpContext) {
    console.log('AdminController: stats called')
    try {
      // Use DB query builder for reliable stats
      // Note: Knex/Postgres returns count as string in an array of objects
      const totalUsers = await db.from('users').count('* as total')
      const activeSubs = await db.from('users').where('subscription_active', true).count('* as total')
      const totalMatches = await db.from('matches').where('status', 'matched').count('* as total')
      
      console.log('AdminController: raw stats', { totalUsers, activeSubs, totalMatches })

      // Get recent signups (last 30 days)
      const thirtyDaysAgo = DateTime.now().minus({ days: 30 }).toSQL()
      const recentSignups = await db.from('users')
        .where('created_at', '>=', thirtyDaysAgo)
        .count('* as total')

      // Helper to safely extract count
      const getCount = (result: any) => {
        const val = result[0]?.total || result[0]?.count || 0
        return Number(val)
      }

      const stats = {
        totalUsers: getCount(totalUsers),
        activeSubscriptions: getCount(activeSubs),
        totalMatches: getCount(totalMatches),
        recentSignups: getCount(recentSignups),
      }
      
      console.log('AdminController: computed stats', stats)

      return response.ok({
        success: true,
        data: stats
      })
    } catch (error) {
      console.error('AdminController: stats error', error)
      return response.internalServerError({ success: false, error: error.message })
    }
  }

  /**
   * GET /admin/users
   * List all users with pagination
   */
  async users({ request, response }: HttpContext) {
    console.log('AdminController: users called', request.qs())
    try {
      const page = Number(request.input('page', 1))
      const limit = Number(request.input('limit', 10))
      const search = request.input('search')

      const query = User.query()
        .preload('profile')
        .orderBy('created_at', 'desc')

      if (search) {
        query.where((q) => {
          q.where('email', 'ilike', `%${search}%`)
           .orWhereHas('profile', (p) => {
             p.where('first_name', 'ilike', `%${search}%`)
           })
        })
      }

      const users = await query.paginate(page, limit)
      console.log('AdminController: users found', users.length)

      return response.ok({
        success: true,
        data: users,
      })
    } catch (error) {
      console.error('AdminController: users error', error)
      return response.internalServerError({ success: false, error: error.message })
    }
  }

  /**
   * POST /admin/users/:id/toggle-role
   * Toggle user role (user/admin)
   */
  async toggleRole({ params, response }: HttpContext) {
    const user = await User.find(params.id)
    if (!user) {
      return response.notFound({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Utilisateur non trouvé' }
      })
    }

    // Prevent removing own admin status if you are the only one? 
    // For simplicity, just toggle.
    user.role = user.role === 'admin' ? 'user' : 'admin'
    await user.save()

    return response.ok({
      success: true,
      data: {
        id: user.id,
        role: user.role
      }
    })
  }
}
