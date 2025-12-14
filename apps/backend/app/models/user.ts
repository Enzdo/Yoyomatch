import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, column, hasOne, hasMany } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import type { HasOne, HasMany } from '@adonisjs/lucid/types/relations'
import Profile from '#models/profile'
import QuizAnswer from '#models/quiz_answer'
import Match from '#models/match'
import Payment from '#models/payment'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder) {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare emailVerified: boolean

  @column()
  declare emailVerificationToken: string | null

  @column()
  declare role: 'user' | 'admin'

  @column()
  declare passwordResetToken: string | null

  @column()
  declare subscriptionType: 'one_match' | 'one_night' | null

  @column()
  declare subscriptionActive: boolean

  @column()
  declare stripeCustomerId: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasOne(() => Profile)
  declare profile: HasOne<typeof Profile>

  @hasMany(() => QuizAnswer)
  declare quizAnswers: HasMany<typeof QuizAnswer>

  @hasMany(() => Match, { foreignKey: 'user1Id' })
  declare matchesAsUser1: HasMany<typeof Match>

  @hasMany(() => Match, { foreignKey: 'user2Id' })
  declare matchesAsUser2: HasMany<typeof Match>

  @hasMany(() => Payment)
  declare payments: HasMany<typeof Payment>
}
