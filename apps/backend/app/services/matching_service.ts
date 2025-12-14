import User from '#models/user'
import Profile from '#models/profile'
import QuizAnswer from '#models/quiz_answer'
import Match from '#models/match'
import MatchSession from '#models/match_session'
import Conversation from '#models/conversation'
import { DateTime } from 'luxon'

interface UserScore {
  userId: string
  score: number
  profile: Profile
}

export default class MatchingService {
  /**
   * Find a compatible match for a user
   */
  async findMatch(userId: string): Promise<{ match: Match | null; isSecondRound: boolean }> {
    const user = await User.find(userId)
    if (!user) throw new Error('User not found')

    await user.load('profile')
    if (!user.profile) throw new Error('Profile not completed')

    // Check if user already has a pending match
    const existingMatch = await Match.query()
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .whereIn('status', ['pending', 'user1_accepted', 'user2_accepted'])
      .first()

    if (existingMatch) {
      return { match: existingMatch, isSecondRound: existingMatch.isSecondRound }
    }

    // Get user's quiz answers for compatibility calculation
    const userAnswers = await QuizAnswer.query().where('userId', userId)
    if (userAnswers.length === 0) throw new Error('Quiz not completed')

    // Find potential matches
    const potentialMatches = await this.findPotentialMatches(user, user.profile)

    if (potentialMatches.length === 0) {
      // Check for second round (both users refused their matches)
      return this.findSecondRoundMatch(userId)
    }

    // Calculate compatibility scores
    const scoredMatches = await this.calculateCompatibilityScores(
      userAnswers,
      potentialMatches,
      user.profile
    )

    if (scoredMatches.length === 0) {
      return { match: null, isSecondRound: false }
    }

    // Get the best match
    const bestMatch = scoredMatches[0]

    // Create or get current match session
    let session = await MatchSession.query()
      .where('status', 'matching')
      .first()

    if (!session) {
      session = await MatchSession.create({
        status: 'matching',
        subscriptionType: 'one_match',
        scheduledAt: DateTime.now(),
        startedAt: DateTime.now(),
      })
    }

    // Create the match
    const match = await Match.create({
      sessionId: session.id,
      user1Id: userId,
      user2Id: bestMatch.userId,
      compatibilityScore: bestMatch.score,
      status: 'pending',
      isSecondRound: false,
    })

    return { match, isSecondRound: false }
  }

  /**
   * Find potential matches based on preferences
   */
  private async findPotentialMatches(user: User, profile: Profile): Promise<Profile[]> {
    // 1. Basic filtering (not me, active sub)
    const query = Profile.query()
      .whereNot('userId', user.id)
      .preload('user', (q) => {
        q.where('subscriptionActive', true)
      })

    // 2. Filter by MY preferences
    
    // Gender
    if (profile.genderPreference && profile.genderPreference.length > 0) {
      // Handle array stored as string if necessary, but Lucid should handle JSON array
      // If it's stored as JSON string in DB but array in model
      query.whereRaw("gender = ANY(?)", [profile.genderPreference])
    }

    // Age Range
    if (profile.ageRangeMin && profile.ageRangeMax) {
       const today = DateTime.now()
       const maxBirthDate = today.minus({ years: profile.ageRangeMin }) // e.g. 2024 - 18 = 2006 (Youngest allowed)
       const minBirthDate = today.minus({ years: profile.ageRangeMax + 1 }) // e.g. 2024 - 51 = 1973 (Oldest allowed)
       
       query.whereBetween('birthDate', [minBirthDate.toSQLDate(), maxBirthDate.toSQLDate()])
    }

    // Looking For
    if (profile.lookingFor && profile.lookingFor !== 'both') {
        // If I want 'love', I accept 'love' or 'both'
        query.whereIn('lookingFor', [profile.lookingFor, 'both'])
    }

    const candidates = await query

    // 3. Filter by THEIR preferences (Do I match them?)
    const validCandidates = candidates.filter(candidate => {
        // Check if I match their gender preference
        if (candidate.genderPreference && candidate.genderPreference.length > 0) {
            if (!candidate.genderPreference.includes(profile.gender)) {
                return false
            }
        }

        // Check if I match their age preference
        const myAge = Math.floor(DateTime.now().diff(profile.birthDate, 'years').years)
        if (candidate.ageRangeMin && myAge < candidate.ageRangeMin) return false
        if (candidate.ageRangeMax && myAge > candidate.ageRangeMax) return false

        // Check if I match their looking for
        if (candidate.lookingFor !== 'both' && candidate.lookingFor !== profile.lookingFor) {
             // If they want specific and I'm specific but different
             if (profile.lookingFor !== 'both') return false
        }

        return true
    })

    // 4. Filter out previous matches
    const previousMatches = await Match.query()
      .where((q) => {
        q.where('user1Id', user.id).orWhere('user2Id', user.id)
      })
      .select('user1Id', 'user2Id')

    const matchedUserIds = new Set<string>()
    previousMatches.forEach((m) => {
      matchedUserIds.add(m.user1Id)
      matchedUserIds.add(m.user2Id)
    })

    return validCandidates.filter((p) => p.user && !matchedUserIds.has(p.userId))
  }

  /**
   * Calculate compatibility scores based on quiz answers + bonuses
   */
  private async calculateCompatibilityScores(
    userAnswers: QuizAnswer[],
    potentialMatches: Profile[],
    userProfile?: Profile // Pass user profile for demographic bonuses
  ): Promise<UserScore[]> {
    const scores: UserScore[] = []
    
    // Need user profile for bonuses if not passed (backwards compat, but we should pass it)
    if (!userProfile && userAnswers.length > 0) {
        // Fallback or fetch? We called findPotentialMatches with it, so we should have it.
        // Assuming userProfile is available or we accept omitting bonuses if missing
    }

    const userAnswerMap = new Map(userAnswers.map((a) => [a.questionId, a.value]))

    for (const profile of potentialMatches) {
      const matchAnswers = await QuizAnswer.query().where('userId', profile.userId)

      if (matchAnswers.length === 0) continue

      // 1. Quiz Score
      let quizTotal = 0
      let quizMax = 0

      for (const answer of matchAnswers) {
        const userValue = userAnswerMap.get(answer.questionId)
        if (userValue !== undefined) {
          const diff = Math.abs(userValue - answer.value)
          const similarity = 1 - diff / 5 // 1-5 scale
          quizTotal += similarity * 100
          quizMax += 100
        }
      }

      let compatibilityScore = quizMax > 0 ? (quizTotal / quizMax) * 100 : 0

      // 2. Bonuses
      if (userProfile) {
          // City Bonus (+10)
          if (userProfile.city && profile.city && 
              userProfile.city.toLowerCase().trim() === profile.city.toLowerCase().trim()) {
              compatibilityScore += 10
          }

          // Age Gap Bonus (+5 if < 5 years)
          const myAge = Math.floor(DateTime.now().diff(userProfile.birthDate, 'years').years)
          const theirAge = Math.floor(DateTime.now().diff(profile.birthDate, 'years').years)
          if (Math.abs(myAge - theirAge) < 5) {
              compatibilityScore += 5
          }

          // Exact Intent Bonus (+5)
          if (userProfile.lookingFor === profile.lookingFor) {
              compatibilityScore += 5
          }
      }

      // Clamp to 100
      compatibilityScore = Math.min(Math.round(compatibilityScore), 100)

      scores.push({
        userId: profile.userId,
        score: compatibilityScore,
        profile,
      })
    }

    // Sort by score descending
    return scores.sort((a, b) => b.score - a.score)
  }

  /**
   * Find second round match (for users who both refused)
   */
  private async findSecondRoundMatch(
    userId: string
  ): Promise<{ match: Match | null; isSecondRound: boolean }> {
    // Find users who were refused and also refused their match
    const refusedMatches = await Match.query()
      .where('status', 'both_rejected')
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .first()

    if (!refusedMatches) {
      return { match: null, isSecondRound: false }
    }

    // Find another user in the same situation
    const otherRefusedUsers = await Match.query()
      .where('status', 'both_rejected')
      .whereNot('user1Id', userId)
      .whereNot('user2Id', userId)
      .first()

    if (!otherRefusedUsers) {
      return { match: null, isSecondRound: false }
    }

    // Get the other user from that match
    const otherUserId = otherRefusedUsers.user1Id

    // Create second round match
    let session = await MatchSession.query().where('status', 'matching').first()
    if (!session) {
      session = await MatchSession.create({
        status: 'matching',
        subscriptionType: 'one_match',
        scheduledAt: DateTime.now(),
        startedAt: DateTime.now(),
      })
    }

    const match = await Match.create({
      sessionId: session.id,
      user1Id: userId,
      user2Id: otherUserId,
      compatibilityScore: 50, // Default score for second round
      status: 'pending',
      isSecondRound: true,
    })

    return { match, isSecondRound: true }
  }

  /**
   * Process match response
   */
  async respondToMatch(
    userId: string,
    matchId: string,
    response: 'accept' | 'reject'
  ): Promise<{ status: string; conversationId?: string }> {
    const match = await Match.find(matchId)
    if (!match) throw new Error('Match not found')

    const isUser1 = match.user1Id === userId
    const isUser2 = match.user2Id === userId

    if (!isUser1 && !isUser2) {
      throw new Error('Not authorized')
    }

    // Update response
    if (isUser1) {
      match.user1Response = response
      match.user1RespondedAt = DateTime.now()
    } else {
      match.user2Response = response
      match.user2RespondedAt = DateTime.now()
    }

    // Determine match status
    if (match.user1Response && match.user2Response) {
      if (match.user1Response === 'accept' && match.user2Response === 'accept') {
        match.status = 'matched'
        match.matchedAt = DateTime.now()

        // Icebreaker questions
        const icebreakers = [
          "Si tu pouvais dîner avec n'importe qui, vivant ou mort, qui choisirais-tu ?",
          "Quel est ton film préféré et pourquoi ?",
          "Quel est le voyage de tes rêves ?",
          "Pizza avec ou sans ananas ? (Attention, sujet sensible !)",
          "Quelle est ta plus grande passion ?",
          "Si tu avais un super-pouvoir, ce serait lequel ?",
          "Quel est le dernier livre que tu as adoré ?",
          "Plutôt matin ou soir ?",
          "Quel est ton meilleur souvenir d'enfance ?",
          "Si tu pouvais vivre dans une série TV, laquelle choisirais-tu ?"
        ]
        const randomQuestion = icebreakers[Math.floor(Math.random() * icebreakers.length)]

        // Create conversation
        const conversation = await Conversation.create({
          matchId: match.id,
          user1Id: match.user1Id,
          user2Id: match.user2Id,
          isActive: true,
          icebreakerQuestion: randomQuestion,
          icebreakerCompleted: false,
        })

        await match.save()
        return { status: 'matched', conversationId: conversation.id }
      } else if (match.user1Response === 'reject' && match.user2Response === 'reject') {
        match.status = 'both_rejected'
      } else {
        match.status = 'one_rejected'
      }
    } else {
      // Waiting for other user
      if (isUser1 && response === 'accept') {
        match.status = 'user1_accepted'
      } else if (isUser2 && response === 'accept') {
        match.status = 'user2_accepted'
      }
    }

    await match.save()
    return { status: match.status }
  }
}
