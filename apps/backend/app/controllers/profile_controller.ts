import type { HttpContext } from '@adonisjs/core/http'
import Profile from '#models/profile'
import User from '#models/user'
import Match from '#models/match'
import Conversation from '#models/conversation'
import { createProfileSchema, updateProfileSchema } from '@yoyomatch/shared'
import { DateTime } from 'luxon'

export default class ProfileController {
  /**
   * GET /profile
   * Get current user's profile
   */
  async show({ response, session }: HttpContext) {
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

    await user.load('profile')

    if (!user.profile) {
      return response.notFound({
        success: false,
        error: { code: 'PROFILE_NOT_FOUND', message: 'Profil non trouvé' },
      })
    }

    return response.ok({
      success: true,
      data: user.profile,
    })
  }

  /**
   * GET /profile/:userId
   * Get another user's profile (only if matched)
   */
  async showUser({ params, response, session }: HttpContext) {
    const currentUserId = session.get('userId')
    if (!currentUserId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const targetUserId = params.userId

    // Check if there's a mutual match between the two users
    const match = await Match.query()
      .where('status', 'matched')
      .where((query) => {
        query
          .where((q) => {
            q.where('user1Id', currentUserId).where('user2Id', targetUserId)
          })
          .orWhere((q) => {
            q.where('user1Id', targetUserId).where('user2Id', currentUserId)
          })
      })
      .first()

    if (!match) {
      return response.forbidden({
        success: false,
        error: { code: 'NOT_MATCHED', message: 'Vous devez avoir matché avec cette personne pour voir son profil' },
      })
    }

    // Get the target user's profile
    const targetUser = await User.find(targetUserId)
    if (!targetUser) {
      return response.notFound({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'Utilisateur non trouvé' },
      })
    }

    await targetUser.load('profile')

    if (!targetUser.profile) {
      return response.notFound({
        success: false,
        error: { code: 'PROFILE_NOT_FOUND', message: 'Profil non trouvé' },
      })
    }

    // Get conversation if exists
    const conversation = await Conversation.query()
      .where('matchId', match.id)
      .first()

    // Calculate age from birthDate
    const age = targetUser.profile.birthDate 
      ? Math.floor(DateTime.now().diff(targetUser.profile.birthDate, 'years').years)
      : null

    return response.ok({
      success: true,
      data: {
        profile: {
          firstName: targetUser.profile.firstName,
          age,
          gender: targetUser.profile.gender,
          city: targetUser.profile.city,
          country: targetUser.profile.country,
          bio: targetUser.profile.bio,
          lookingFor: targetUser.profile.lookingFor,
          email: targetUser.email, // Revealed after match
          photos: targetUser.profile.photos || [],
          socialLinks: targetUser.profile.socialLinks || {},
        },
        compatibilityScore: match.compatibilityScore,
        conversationId: conversation?.id || null,
        matchedAt: match.matchedAt,
      },
    })
  }

  /**
   * POST /profile
   * Create user profile
   */
  async store({ request, response, session }: HttpContext) {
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

    await user.load('profile')

    if (user.profile) {
      return response.conflict({
        success: false,
        error: { code: 'PROFILE_ALREADY_EXISTS', message: 'Profil déjà existant' },
      })
    }

    const body = request.body()
    const result = createProfileSchema.safeParse(body)
    
    if (!result.success) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Données invalides', details: result.error.flatten() },
      })
    }

    const data = result.data

    const profile = await Profile.create({
      userId: user.id,
      firstName: data.firstName,
      birthDate: DateTime.fromJSDate(new Date(data.birthDate)),
      gender: data.gender,
      lookingFor: data.lookingFor,
      genderPreference: data.genderPreference,
      ageRangeMin: data.ageRangeMin,
      ageRangeMax: data.ageRangeMax,
      city: data.city,
      country: data.country,
      bio: data.bio || null,
      photos: data.photos || [],
      socialLinks: data.socialLinks || {},
    })

    return response.created({
      success: true,
      data: profile,
    })
  }

  /**
   * PUT /profile
   * Update user profile
   */
  async update({ request, response, session }: HttpContext) {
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

    await user.load('profile')

    if (!user.profile) {
      return response.notFound({
        success: false,
        error: { code: 'PROFILE_NOT_FOUND', message: 'Profil non trouvé' },
      })
    }

    const body = request.body()
    const result = updateProfileSchema.safeParse(body)
    
    if (!result.success) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Données invalides', details: result.error.flatten() },
      })
    }

    const updateData: any = { ...result.data }
    if (updateData.birthDate) {
      updateData.birthDate = DateTime.fromJSDate(new Date(updateData.birthDate))
    }
    // Ensure arrays/objects are properly handled if passed
    if (updateData.photos) updateData.photos = updateData.photos
    if (updateData.socialLinks) updateData.socialLinks = updateData.socialLinks

    user.profile.merge(updateData)
    await user.profile.save()

    return response.ok({
      success: true,
      data: user.profile,
    })
  }

  /**
   * POST /profile/photo
   * Upload profile photo
   */
  async uploadPhoto({ request, response, session }: HttpContext) {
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

    await user.load('profile')

    if (!user.profile) {
      return response.notFound({
        success: false,
        error: { code: 'PROFILE_NOT_FOUND', message: 'Profil non trouvé' },
      })
    }

    const photo = request.file('photo', {
      size: '5mb',
      extnames: ['jpg', 'jpeg', 'png', 'webp'],
    })

    if (!photo) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Photo requise' },
      })
    }

    // TODO: Upload to Supabase Storage
    // For now, just save locally
    await photo.move('public/uploads/profiles', {
      name: `${user.id}.${photo.extname}`,
      overwrite: true,
    })

    user.profile.photoUrl = `/uploads/profiles/${user.id}.${photo.extname}`
    await user.profile.save()

    return response.ok({
      success: true,
      data: { photoUrl: user.profile.photoUrl },
    })
  }

  /**
   * POST /profile/gallery-photo
   * Upload a photo for the gallery
   */
  async uploadGalleryPhoto({ request, response, session }: HttpContext) {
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

    const photo = request.file('photo', {
      size: '5mb',
      extnames: ['jpg', 'jpeg', 'png', 'webp'],
    })

    if (!photo) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Photo requise' },
      })
    }

    // Generate unique name
    const fileName = `${user.id}_gallery_${Date.now()}.${photo.extname}`

    // TODO: Upload to Supabase Storage
    await photo.move('public/uploads/profiles', {
      name: fileName,
      overwrite: true,
    })

    const photoUrl = `/uploads/profiles/${fileName}`

    return response.ok({
      success: true,
      data: { photoUrl },
    })
  }
}
