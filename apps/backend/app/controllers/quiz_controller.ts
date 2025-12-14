import type { HttpContext } from '@adonisjs/core/http'
import QuizAnswer from '#models/quiz_answer'
import { submitQuizSchema } from '@yoyomatch/shared'

// Quiz questions - in production, these would be in the database
const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    category: 'personality',
    question: 'Comment décririez-vous votre personnalité ?',
    options: [
      { id: 'q1_a', text: 'Introvertie', value: 1 },
      { id: 'q1_b', text: 'Plutôt introvertie', value: 2 },
      { id: 'q1_c', text: 'Équilibrée', value: 3 },
      { id: 'q1_d', text: 'Plutôt extravertie', value: 4 },
      { id: 'q1_e', text: 'Extravertie', value: 5 },
    ],
    weight: 1.5,
  },
  {
    id: 'q2',
    category: 'lifestyle',
    question: 'Quel est votre rythme de vie idéal ?',
    options: [
      { id: 'q2_a', text: 'Calme et routinier', value: 1 },
      { id: 'q2_b', text: 'Équilibré', value: 3 },
      { id: 'q2_c', text: 'Actif et spontané', value: 5 },
    ],
    weight: 1.2,
  },
  {
    id: 'q3',
    category: 'values',
    question: "Qu'est-ce qui compte le plus pour vous dans une relation ?",
    options: [
      { id: 'q3_a', text: 'La confiance', value: 1 },
      { id: 'q3_b', text: 'La communication', value: 2 },
      { id: 'q3_c', text: 'La passion', value: 3 },
      { id: 'q3_d', text: 'Le respect mutuel', value: 4 },
      { id: 'q3_e', text: 'Le partage des valeurs', value: 5 },
    ],
    weight: 2.0,
  },
  {
    id: 'q4',
    category: 'interests',
    question: 'Comment préférez-vous passer votre temps libre ?',
    options: [
      { id: 'q4_a', text: 'À la maison, au calme', value: 1 },
      { id: 'q4_b', text: 'Activités culturelles', value: 2 },
      { id: 'q4_c', text: 'Sport et nature', value: 3 },
      { id: 'q4_d', text: 'Sorties et vie sociale', value: 4 },
      { id: 'q4_e', text: 'Voyages et aventures', value: 5 },
    ],
    weight: 1.0,
  },
  {
    id: 'q5',
    category: 'future',
    question: 'Comment voyez-vous votre avenir ?',
    options: [
      { id: 'q5_a', text: 'Fonder une famille', value: 1 },
      { id: 'q5_b', text: 'Carrière et accomplissement', value: 2 },
      { id: 'q5_c', text: 'Équilibre vie pro/perso', value: 3 },
      { id: 'q5_d', text: 'Liberté et indépendance', value: 4 },
      { id: 'q5_e', text: 'Je vis au jour le jour', value: 5 },
    ],
    weight: 1.8,
  },
  {
    id: 'q6',
    category: 'communication',
    question: 'Comment gérez-vous les conflits ?',
    options: [
      { id: 'q6_a', text: "J'évite la confrontation", value: 1 },
      { id: 'q6_b', text: "J'ai besoin de temps pour réfléchir", value: 2 },
      { id: 'q6_c', text: 'Je préfère en discuter calmement', value: 3 },
      { id: 'q6_d', text: "J'exprime directement mes émotions", value: 4 },
    ],
    weight: 1.5,
  },
  {
    id: 'q7',
    category: 'romance',
    question: 'Quel type de romantisme vous correspond ?',
    options: [
      { id: 'q7_a', text: 'Gestes du quotidien', value: 1 },
      { id: 'q7_b', text: 'Surprises occasionnelles', value: 2 },
      { id: 'q7_c', text: 'Grandes déclarations', value: 3 },
      { id: 'q7_d', text: 'Aventures à deux', value: 4 },
    ],
    weight: 1.0,
  },
  {
    id: 'q8',
    category: 'social',
    question: 'Quelle importance accordez-vous à votre cercle social ?',
    options: [
      { id: 'q8_a', text: 'Très importante', value: 5 },
      { id: 'q8_b', text: 'Importante', value: 4 },
      { id: 'q8_c', text: 'Modérée', value: 3 },
      { id: 'q8_d', text: 'Peu importante', value: 2 },
      { id: 'q8_e', text: 'Je préfère être en petit comité', value: 1 },
    ],
    weight: 1.0,
  },
]

export default class QuizController {
  /**
   * GET /quiz/questions
   * Get all quiz questions
   */
  async questions({ response }: HttpContext) {
    return response.ok({
      success: true,
      data: QUIZ_QUESTIONS,
    })
  }

  /**
   * POST /quiz/submit
   * Submit quiz answers
   */
  async submit({ request, response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }

    const body = request.body()
    const result = submitQuizSchema.safeParse(body)
    
    if (!result.success) {
      return response.badRequest({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Données invalides', details: result.error.flatten() },
      })
    }
    
    const { answers } = result.data

    // Check if quiz already completed
    const existingAnswers = await QuizAnswer.query().where('userId', userId).first()
    if (existingAnswers) {
      return response.conflict({
        success: false,
        error: { code: 'QUIZ_ALREADY_COMPLETED', message: 'Quiz déjà complété' },
      })
    }

    // Validate and save answers
    const scores: Record<string, number> = {}
    const answerRecords: Array<{
      userId: string
      questionId: string
      optionId: string
      value: number
    }> = []

    for (const answer of answers) {
      const question = QUIZ_QUESTIONS.find((q) => q.id === answer.questionId)
      if (!question) continue

      const option = question.options.find((o) => o.id === answer.optionId)
      if (!option) continue

      // Calculate weighted score per category
      if (!scores[question.category]) {
        scores[question.category] = 0
      }
      scores[question.category] += option.value * question.weight

      answerRecords.push({
        userId: userId,
        questionId: answer.questionId,
        optionId: answer.optionId,
        value: option.value,
      })
    }

    // Save all answers
    await QuizAnswer.createMany(answerRecords)

    return response.created({
      success: true,
      data: {
        message: 'Quiz complété avec succès',
        scores,
      },
    })
  }

  /**
   * GET /quiz/results
   * Get user's quiz results
   */
  async results({ response, session }: HttpContext) {
    const userId = session.get('userId')
    if (!userId) {
      return response.unauthorized({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Non authentifié' },
      })
    }
    
    const answers = await QuizAnswer.query().where('userId', userId)

    if (answers.length === 0) {
      return response.notFound({
        success: false,
        error: { code: 'QUIZ_NOT_COMPLETED', message: 'Quiz non complété' },
      })
    }

    // Calculate scores
    const scores: Record<string, number> = {}

    for (const answer of answers) {
      const question = QUIZ_QUESTIONS.find((q) => q.id === answer.questionId)
      if (!question) continue

      if (!scores[question.category]) {
        scores[question.category] = 0
      }
      scores[question.category] += answer.value * question.weight
    }

    return response.ok({
      success: true,
      data: {
        completedAt: answers[0].createdAt,
        scores,
      },
    })
  }
}
