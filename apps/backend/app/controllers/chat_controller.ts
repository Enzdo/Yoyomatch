import type { HttpContext } from '@adonisjs/core/http'
import Conversation from '#models/conversation'
import Message from '#models/message'
import { DateTime } from 'luxon'

export default class ChatController {
  /**
   * GET /chat/conversations
   * Get all conversations for the current user
   */
  async conversations({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const conversations = await Conversation.query()
      .where('user1Id', userId)
      .orWhere('user2Id', userId)
      .where('isActive', true)
      .preload('user1', (query) => query.preload('profile'))
      .preload('user2', (query) => query.preload('profile'))
      .preload('messages', (query) => query.orderBy('createdAt', 'desc').limit(1))
      .orderBy('updatedAt', 'desc')

    return response.ok({
      success: true,
      data: conversations.map((conv) => {
        const otherUser = conv.user1Id === userId ? conv.user2 : conv.user1
        const lastMessage = conv.messages[0] || null
        return {
          id: conv.id,
          matchId: conv.matchId,
          otherUser: {
            id: otherUser.id,
            firstName: otherUser.profile?.firstName || 'Anonyme',
          },
          lastMessage: lastMessage ? {
            content: lastMessage.content,
            senderId: lastMessage.senderId,
            createdAt: lastMessage.createdAt,
            isRead: lastMessage.isRead,
          } : null,
          updatedAt: conv.updatedAt,
        }
      }),
    })
  }

  /**
   * GET /chat/:conversationId
   * Get messages for a conversation
   */
  async messages({ params, response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const conversation = await Conversation.query()
      .where('id', params.conversationId)
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .preload('user1', (query) => query.preload('profile'))
      .preload('user2', (query) => query.preload('profile'))
      .first()

    if (!conversation) {
      return response.notFound({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Conversation non trouvée' },
      })
    }

    const messages = await Message.query()
      .where('conversationId', params.conversationId)
      .orderBy('createdAt', 'asc')
      .limit(100)

    // Mark messages as read
    await Message.query()
      .where('conversationId', params.conversationId)
      .whereNot('senderId', userId)
      .where('isRead', false)
      .update({ isRead: true, readAt: DateTime.now() })

    const otherUser = conversation.user1Id === userId ? conversation.user2 : conversation.user1

    // Determine icebreaker info
    const isUser1 = conversation.user1Id === userId
    const myAnswer = isUser1 ? conversation.user1Answer : conversation.user2Answer
    const otherAnswer = isUser1 ? conversation.user2Answer : conversation.user1Answer
    
    // Only reveal other answer if both have answered (icebreakerCompleted is true)
    // Or if icebreakerCompleted logic is handled on update. 
    // Ideally conversation.icebreakerCompleted should be trusted.

    return response.ok({
      success: true,
      data: {
        conversation: {
          id: conversation.id,
          matchId: conversation.matchId,
          otherUser: {
            id: otherUser.id,
            firstName: otherUser.profile?.firstName || 'Anonyme',
          },
          icebreaker: {
            question: conversation.icebreakerQuestion,
            completed: conversation.icebreakerCompleted,
            myAnswer,
            otherAnswer: conversation.icebreakerCompleted ? otherAnswer : null,
          }
        },
        messages: messages.map((msg) => ({
          id: msg.id,
          content: msg.content,
          senderId: msg.senderId,
          isRead: msg.isRead,
          createdAt: msg.createdAt,
        })),
      },
    })
  }

  /**
   * POST /chat/:conversationId/answer-icebreaker
   * Answer the icebreaker question
   */
  async answerIcebreaker({ params, request, response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const { answer } = request.body()
    if (!answer || answer.trim().length === 0) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Réponse vide' },
      })
    }

    const conversation = await Conversation.find(params.conversationId)
    if (!conversation) {
      return response.notFound({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Conversation non trouvée' },
      })
    }

    if (conversation.user1Id !== userId && conversation.user2Id !== userId) {
      return response.forbidden({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Accès refusé' },
      })
    }

    if (conversation.icebreakerCompleted) {
      return response.badRequest({
        success: false,
        error: { code: 'ALREADY_COMPLETED', message: 'Icebreaker déjà terminé' },
      })
    }

    // Save answer
    if (conversation.user1Id === userId) {
      conversation.user1Answer = answer.trim()
    } else {
      conversation.user2Answer = answer.trim()
    }

    // Check if both answered
    if (conversation.user1Answer && conversation.user2Answer) {
      conversation.icebreakerCompleted = true
      
      // Create system message or just let them know?
      // Optional: Insert a system message saying "Icebreaker completed!"
    }

    await conversation.save()

    return response.ok({
      success: true,
      data: {
        completed: conversation.icebreakerCompleted,
        myAnswer: answer.trim(),
        otherAnswer: conversation.icebreakerCompleted 
          ? (conversation.user1Id === userId ? conversation.user2Answer : conversation.user1Answer) 
          : null
      }
    })
  }

  /**
   * POST /chat/:conversationId/send
   * Send a message
   */
  async send({ params, request, response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const { content } = request.body()
    if (!content || content.trim().length === 0) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Message vide' },
      })
    }

    const conversation = await Conversation.query()
      .where('id', params.conversationId)
      .where((query) => {
        query.where('user1Id', userId).orWhere('user2Id', userId)
      })
      .first()

    if (!conversation) {
      return response.notFound({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Conversation non trouvée' },
      })
    }

    if (!conversation.isActive) {
      return response.forbidden({
        success: false,
        error: { code: 'CONVERSATION_CLOSED', message: 'Cette conversation est fermée' },
      })
    }

    // Block if icebreaker not completed (and it exists)
    if (conversation.icebreakerQuestion && !conversation.icebreakerCompleted) {
        return response.forbidden({
            success: false,
            error: { code: 'ICEBREAKER_REQUIRED', message: 'Veuillez répondre à la question brise-glace pour commencer.' }
        })
    }

    const message = await Message.create({
      conversationId: conversation.id,
      senderId: userId,
      content: content.trim(),
      isRead: false,
    })

    // Update conversation timestamp
    conversation.updatedAt = message.createdAt
    await conversation.save()

    return response.created({
      success: true,
      data: {
        id: message.id,
        content: message.content,
        senderId: message.senderId,
        isRead: message.isRead,
        createdAt: message.createdAt,
      },
    })
  }
}
