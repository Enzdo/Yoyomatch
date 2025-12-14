import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import Profile from '#models/profile'
import QuizAnswer from '#models/quiz_answer'
import Match from '#models/match'
import MatchSession from '#models/match_session'
import Conversation from '#models/conversation'
import Message from '#models/message'
import { DateTime } from 'luxon'

export default class DemoSeeder extends BaseSeeder {
  async run() {
    console.log('🌱 Creating demo data...')

    // Create demo users
    const demoUsers = [
      {
        email: 'marie@demo.com',
        password: 'password123',
        profile: {
          firstName: 'Marie',
          birthDate: '1995-03-15',
          gender: 'female',
          lookingFor: 'love',
          city: 'Paris',
          bio: 'Passionnée de voyages et de cuisine. Je cherche quelqu\'un avec qui partager des aventures.',
          ageRangeMin: 25,
          ageRangeMax: 40,
        },
        quizAnswers: [
          { questionId: 'q1', optionId: 'q1_c', value: 3 },
          { questionId: 'q2', optionId: 'q2_b', value: 3 },
          { questionId: 'q3', optionId: 'q3_a', value: 1 },
          { questionId: 'q4', optionId: 'q4_e', value: 5 },
          { questionId: 'q5', optionId: 'q5_c', value: 3 },
          { questionId: 'q6', optionId: 'q6_c', value: 3 },
          { questionId: 'q7', optionId: 'q7_b', value: 2 },
          { questionId: 'q8', optionId: 'q8_b', value: 4 },
        ],
      },
      {
        email: 'thomas@demo.com',
        password: 'password123',
        profile: {
          firstName: 'Thomas',
          birthDate: '1992-07-22',
          gender: 'male',
          lookingFor: 'love',
          city: 'Lyon',
          bio: 'Développeur le jour, musicien la nuit. Fan de jazz et de bons restaurants.',
          ageRangeMin: 23,
          ageRangeMax: 35,
        },
        quizAnswers: [
          { questionId: 'q1', optionId: 'q1_b', value: 2 },
          { questionId: 'q2', optionId: 'q2_b', value: 3 },
          { questionId: 'q3', optionId: 'q3_b', value: 2 },
          { questionId: 'q4', optionId: 'q4_b', value: 2 },
          { questionId: 'q5', optionId: 'q5_c', value: 3 },
          { questionId: 'q6', optionId: 'q6_c', value: 3 },
          { questionId: 'q7', optionId: 'q7_a', value: 1 },
          { questionId: 'q8', optionId: 'q8_c', value: 3 },
        ],
      },
      {
        email: 'julie@demo.com',
        password: 'password123',
        profile: {
          firstName: 'Julie',
          birthDate: '1998-11-08',
          gender: 'female',
          lookingFor: 'love',
          city: 'Bordeaux',
          bio: 'Sportive et nature lover 🌿 Je cherche quelqu\'un d\'authentique.',
          ageRangeMin: 24,
          ageRangeMax: 38,
        },
        quizAnswers: [
          { questionId: 'q1', optionId: 'q1_d', value: 4 },
          { questionId: 'q2', optionId: 'q2_c', value: 5 },
          { questionId: 'q3', optionId: 'q3_d', value: 4 },
          { questionId: 'q4', optionId: 'q4_c', value: 3 },
          { questionId: 'q5', optionId: 'q5_a', value: 1 },
          { questionId: 'q6', optionId: 'q6_d', value: 4 },
          { questionId: 'q7', optionId: 'q7_d', value: 4 },
          { questionId: 'q8', optionId: 'q8_a', value: 5 },
        ],
      },
      {
        email: 'lucas@demo.com',
        password: 'password123',
        profile: {
          firstName: 'Lucas',
          birthDate: '1990-05-30',
          gender: 'male',
          lookingFor: 'love',
          city: 'Marseille',
          bio: 'Chef cuisinier passionné. La vie est trop courte pour mal manger !',
          ageRangeMin: 25,
          ageRangeMax: 40,
        },
        quizAnswers: [
          { questionId: 'q1', optionId: 'q1_e', value: 5 },
          { questionId: 'q2', optionId: 'q2_c', value: 5 },
          { questionId: 'q3', optionId: 'q3_c', value: 3 },
          { questionId: 'q4', optionId: 'q4_d', value: 4 },
          { questionId: 'q5', optionId: 'q5_b', value: 2 },
          { questionId: 'q6', optionId: 'q6_d', value: 4 },
          { questionId: 'q7', optionId: 'q7_c', value: 3 },
          { questionId: 'q8', optionId: 'q8_a', value: 5 },
        ],
      },
      {
        email: 'emma@demo.com',
        password: 'password123',
        profile: {
          firstName: 'Emma',
          birthDate: '1996-09-12',
          gender: 'female',
          lookingFor: 'love',
          city: 'Nice',
          bio: 'Artiste peintre et rêveuse. Je cherche quelqu\'un qui aime l\'art et la beauté.',
          ageRangeMin: 26,
          ageRangeMax: 42,
        },
        quizAnswers: [
          { questionId: 'q1', optionId: 'q1_a', value: 1 },
          { questionId: 'q2', optionId: 'q2_a', value: 1 },
          { questionId: 'q3', optionId: 'q3_e', value: 5 },
          { questionId: 'q4', optionId: 'q4_a', value: 1 },
          { questionId: 'q5', optionId: 'q5_d', value: 4 },
          { questionId: 'q6', optionId: 'q6_b', value: 2 },
          { questionId: 'q7', optionId: 'q7_c', value: 3 },
          { questionId: 'q8', optionId: 'q8_e', value: 1 },
        ],
      },
    ]

    const createdUsers: User[] = []

    for (const userData of demoUsers) {
      // Check if user already exists
      let user = await User.findBy('email', userData.email)
      
      if (!user) {
        user = await User.create({
          email: userData.email,
          password: userData.password,
          emailVerified: true,
          subscriptionType: 'one_match',
          subscriptionActive: true,
        })
        console.log(`✅ Created user: ${userData.email}`)
      } else {
        // Update subscription
        user.subscriptionActive = true
        user.subscriptionType = 'one_match'
        await user.save()
        console.log(`📝 Updated user: ${userData.email}`)
      }

      // Create or update profile
      let profile = await Profile.findBy('userId', user.id)
      if (!profile) {
        await Profile.create({
          userId: user.id,
          firstName: userData.profile.firstName,
          birthDate: DateTime.fromISO(userData.profile.birthDate),
          gender: userData.profile.gender as 'male' | 'female' | 'non_binary' | 'other',
          lookingFor: userData.profile.lookingFor as 'love' | 'casual' | 'both',
          genderPreference: userData.profile.gender === 'female' ? ['male'] : ['female'],
          city: userData.profile.city,
          country: 'France',
          bio: userData.profile.bio,
          ageRangeMin: userData.profile.ageRangeMin,
          ageRangeMax: userData.profile.ageRangeMax,
        })
        console.log(`  ✅ Created profile for ${userData.profile.firstName}`)
      }

      // Create quiz answers if not exist
      const existingAnswers = await QuizAnswer.query().where('userId', user.id).first()
      if (!existingAnswers) {
        for (const answer of userData.quizAnswers) {
          await QuizAnswer.create({
            userId: user.id,
            ...answer,
          })
        }
        console.log(`  ✅ Created quiz answers`)
      }

      createdUsers.push(user)
    }

    // Get the main test user (first one you created)
    const mainUser = await User.findBy('email', 'test@test.com')
    
    if (mainUser) {
      console.log('\n🎯 Creating matches for test@test.com...')

      // Create a match session
      let session = await MatchSession.query().where('status', 'matching').first()
      if (!session) {
        session = await MatchSession.create({
          status: 'matching',
          subscriptionType: 'one_match',
          scheduledAt: DateTime.now(),
          startedAt: DateTime.now(),
        })
      }

      // Create different types of matches
      
      // Match 1: Pending (waiting for response)
      await Match.create({
        sessionId: session.id,
        user1Id: mainUser.id,
        user2Id: createdUsers[0].id, // Marie
        compatibilityScore: 85,
        status: 'pending',
        isSecondRound: false,
      })
      console.log(`✅ Created pending match with Marie (85% compatibility)`)

      // Match 2: Already matched (both accepted) - with conversation
      const matchedMatch = await Match.create({
        sessionId: session.id,
        user1Id: mainUser.id,
        user2Id: createdUsers[1].id, // Thomas
        compatibilityScore: 78,
        status: 'matched',
        user1Response: 'accept',
        user2Response: 'accept',
        user1RespondedAt: DateTime.now().minus({ hours: 2 }),
        user2RespondedAt: DateTime.now().minus({ hours: 1 }),
        matchedAt: DateTime.now().minus({ hours: 1 }),
        isSecondRound: false,
      })

      // Create conversation for matched users
      const conversation1 = await Conversation.create({
        matchId: matchedMatch.id,
        user1Id: mainUser.id,
        user2Id: createdUsers[1].id,
        isActive: true,
      })

      // Add some messages
      await Message.create({
        conversationId: conversation1.id,
        senderId: createdUsers[1].id,
        content: 'Salut ! Ravi qu\'on ait matché 😊',
        isRead: true,
        readAt: DateTime.now().minus({ minutes: 50 }),
      })
      await Message.create({
        conversationId: conversation1.id,
        senderId: mainUser.id,
        content: 'Hey ! Moi aussi, ton profil m\'a beaucoup plu !',
        isRead: true,
        readAt: DateTime.now().minus({ minutes: 45 }),
      })
      await Message.create({
        conversationId: conversation1.id,
        senderId: createdUsers[1].id,
        content: 'Tu fais quoi dans la vie ?',
        isRead: false,
      })
      console.log(`✅ Created matched conversation with Thomas (78% compatibility)`)

      // Match 3: Another matched conversation with Julie
      const matchedMatch2 = await Match.create({
        sessionId: session.id,
        user1Id: createdUsers[2].id, // Julie
        user2Id: mainUser.id,
        compatibilityScore: 92,
        status: 'matched',
        user1Response: 'accept',
        user2Response: 'accept',
        user1RespondedAt: DateTime.now().minus({ days: 1 }),
        user2RespondedAt: DateTime.now().minus({ days: 1 }),
        matchedAt: DateTime.now().minus({ days: 1 }),
        isSecondRound: false,
      })

      const conversation2 = await Conversation.create({
        matchId: matchedMatch2.id,
        user1Id: createdUsers[2].id,
        user2Id: mainUser.id,
        isActive: true,
      })

      await Message.create({
        conversationId: conversation2.id,
        senderId: createdUsers[2].id,
        content: 'Coucou ! J\'ai vu que tu aimais les voyages, moi aussi ! 🌍',
        isRead: true,
      })
      await Message.create({
        conversationId: conversation2.id,
        senderId: mainUser.id,
        content: 'Oui ! C\'est ma passion. Tu es déjà allée où ?',
        isRead: true,
      })
      await Message.create({
        conversationId: conversation2.id,
        senderId: createdUsers[2].id,
        content: 'Beaucoup d\'endroits ! L\'Asie du Sud-Est, l\'Amérique du Sud... Et toi ?',
        isRead: true,
      })
      await Message.create({
        conversationId: conversation2.id,
        senderId: mainUser.id,
        content: 'Wow impressionnant ! Moi j\'ai fait l\'Europe surtout. L\'Asie me tente beaucoup.',
        isRead: true,
      })
      await Message.create({
        conversationId: conversation2.id,
        senderId: createdUsers[2].id,
        content: 'On pourrait peut-être en parler autour d\'un café ? ☕',
        isRead: false,
      })
      console.log(`✅ Created matched conversation with Julie (92% compatibility)`)

      // Match 4: User1 accepted, waiting for user2
      await Match.create({
        sessionId: session.id,
        user1Id: mainUser.id,
        user2Id: createdUsers[3].id, // Lucas
        compatibilityScore: 71,
        status: 'user1_accepted',
        user1Response: 'accept',
        user1RespondedAt: DateTime.now().minus({ hours: 5 }),
        isSecondRound: false,
      })
      console.log(`✅ Created waiting match with Lucas (71% - you accepted, waiting for response)`)

      // Match 5: Rejected match (in history)
      await Match.create({
        sessionId: session.id,
        user1Id: mainUser.id,
        user2Id: createdUsers[4].id, // Emma
        compatibilityScore: 45,
        status: 'one_rejected',
        user1Response: 'reject',
        user2Response: 'accept',
        user1RespondedAt: DateTime.now().minus({ days: 2 }),
        user2RespondedAt: DateTime.now().minus({ days: 2 }),
        isSecondRound: false,
      })
      console.log(`✅ Created rejected match with Emma (45% - in history)`)

    } else {
      console.log('\n⚠️  No test@test.com user found. Create an account first!')
    }

    console.log('\n🎉 Demo data created successfully!')
    console.log('\n📋 Demo accounts (password: password123):')
    console.log('   - marie@demo.com')
    console.log('   - thomas@demo.com')
    console.log('   - julie@demo.com')
    console.log('   - lucas@demo.com')
    console.log('   - emma@demo.com')
  }
}
