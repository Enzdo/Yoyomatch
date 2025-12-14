import type { HttpContext } from '@adonisjs/core/http'
import Match from '#models/match'
import Refusal from '#models/refusal'
import Conversation from '#models/conversation'
import { DateTime } from 'luxon'

export default class MatchController {
  /**
   * GET /match/current
   * Get current active match for user
   */
  async current({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    // Find pending match where user is either user1 or user2
    const match = await Match.query()
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .whereIn('status', ['pending', 'user1_accepted', 'user2_accepted'])
      .preload('user1', (query) => query.preload('profile'))
      .preload('user2', (query) => query.preload('profile'))
      .first()

    if (!match) {
      return response.ok({
        success: true,
        data: null,
      })
    }

    // Determine if current user has responded
    const isUser1 = match.user1Id === userId
    const userResponse = isUser1 ? match.user1Response : match.user2Response
    const otherUser = isUser1 ? match.user2 : match.user1

    return response.ok({
      success: true,
      data: {
        id: match.id,
        compatibilityScore: match.compatibilityScore,
        status: match.status,
        hasResponded: userResponse !== null,
        response: userResponse,
        isSecondRound: match.isSecondRound,
        createdAt: match.createdAt,
        otherUser: {
          firstName: otherUser.profile?.firstName || 'Anonyme',
          city: otherUser.profile?.city || null,
          bio: otherUser.profile?.bio || null,
        },
      },
    })
  }

  /**
   * POST /match/respond
   * Respond to a match (accept or reject)
   */
  async respond({ request, response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const body = request.body()
    const { matchId, response: matchResponse, reason } = body

    const match = await Match.query()
      .where('id', matchId)
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .first()

    if (!match) {
      return response.notFound({
        success: false,
        error: { code: 'NO_ACTIVE_MATCH', message: 'Match non trouvé' },
      })
    }

    if (!['pending', 'user1_accepted', 'user2_accepted'].includes(match.status)) {
      return response.badRequest({
        success: false,
        error: { code: 'MATCH_EXPIRED', message: 'Ce match a expiré' },
      })
    }

    const isUser1 = match.user1Id === userId
    const currentResponse = isUser1 ? match.user1Response : match.user2Response

    if (currentResponse !== null) {
      return response.badRequest({
        success: false,
        error: { code: 'MATCH_ALREADY_RESPONDED', message: 'Vous avez déjà répondu' },
      })
    }

    // Update response
    if (isUser1) {
      match.user1Response = matchResponse
      match.user1RespondedAt = DateTime.now()
    } else {
      match.user2Response = matchResponse
      match.user2RespondedAt = DateTime.now()
    }

    // If rejection, save reason
    if (matchResponse === 'reject' && reason) {
      await Refusal.create({
        matchId: match.id,
        userId: userId,
        reason,
      })
    }

    // Check if both have responded
    const otherResponse = isUser1 ? match.user2Response : match.user1Response

    let conversationId: string | null = null

    if (otherResponse !== null) {
      // Both responded
      if (match.user1Response === 'accept' && match.user2Response === 'accept') {
        match.status = 'matched'
        match.matchedAt = DateTime.now()
        
        // Create conversation for chat
        const conversation = await Conversation.create({
          matchId: match.id,
          user1Id: match.user1Id,
          user2Id: match.user2Id,
          isActive: true,
        })
        conversationId = conversation.id
      } else if (match.user1Response === 'reject' && match.user2Response === 'reject') {
        match.status = 'both_rejected'
      } else {
        match.status = 'one_rejected'
      }
    } else {
      // Waiting for other user
      if (isUser1 && matchResponse === 'accept') {
        match.status = 'user1_accepted'
      } else if (!isUser1 && matchResponse === 'accept') {
        match.status = 'user2_accepted'
      }
    }

    await match.save()

    // Prepare response
    if (match.status === 'matched') {
      // Load partner info for reveal
      await match.load('user1')
      await match.load('user2')
      await match.user1.load('profile')
      await match.user2.load('profile')

      const partner = isUser1 ? match.user2 : match.user1
      const partnerProfile = partner.profile

      return response.ok({
        success: true,
        data: {
          status: 'matched',
          conversationId,
          reveal: {
            matchId: match.id,
            partner: {
              firstName: partnerProfile?.firstName || 'Anonyme',
              city: partnerProfile?.city || null,
              bio: partnerProfile?.bio || null,
              email: partner.email,
            },
            compatibilityScore: match.compatibilityScore,
          },
        },
      })
    }

    return response.ok({
      success: true,
      data: {
        status: otherResponse === null ? 'waiting' : match.status,
      },
    })
  }

  /**
   * GET /match/history
   * Get user's match history
   */
  async history({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const matches = await Match.query()
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .whereNotIn('status', ['pending', 'user1_accepted', 'user2_accepted'])
      .orderBy('createdAt', 'desc')
      .limit(20)

    return response.ok({
      success: true,
      data: matches.map((match) => ({
        id: match.id,
        status: match.status,
        compatibilityScore: match.compatibilityScore,
        isSecondRound: match.isSecondRound,
        createdAt: match.createdAt,
      })),
    })
  }

  /**
   * GET /match/:matchId/reveal
   * Get revealed match details (only if matched)
   */
  async reveal({ params, response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const { matchId } = params

    const match = await Match.query()
      .where('id', matchId)
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .where('status', 'matched')
      .preload('user1', (query) => query.preload('profile'))
      .preload('user2', (query) => query.preload('profile'))
      .preload('conversation')
      .first()

    if (!match) {
      return response.notFound({
        success: false,
        error: { code: 'NO_ACTIVE_MATCH', message: 'Match non trouvé ou non accepté' },
      })
    }

    const isUser1 = match.user1Id === userId
    const partner = isUser1 ? match.user2 : match.user1
    const partnerProfile = partner.profile

    return response.ok({
      success: true,
      data: {
        matchId: match.id,
        conversationId: match.conversation?.id || null,
        partner: {
          firstName: partnerProfile?.firstName || 'Anonyme',
          city: partnerProfile?.city || null,
          bio: partnerProfile?.bio || null,
          email: partner.email,
        },
        compatibilityScore: match.compatibilityScore,
      },
    })
  }

  /**
   * POST /match/find
   * Find a new match for the user
   */
  async find({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    try {
      const { default: MatchingService } = await import('#services/matching_service')
      const matchingService = new MatchingService()
      const result = await matchingService.findMatch(userId)

      if (!result.match) {
        return response.ok({
          success: true,
          data: { message: 'Aucun match disponible pour le moment', match: null },
        })
      }

      return response.ok({
        success: true,
        data: {
          match: {
            id: result.match.id,
            compatibilityScore: result.match.compatibilityScore,
            isSecondRound: result.isSecondRound,
          },
        },
      })
    } catch (error: any) {
      return response.badRequest({
        success: false,
        error: { code: 'MATCHING_ERROR', message: error.message },
      })
    }
  }
}
