import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Match from '#models/match'

export type SessionStatus = 'scheduled' | 'matching' | 'completed'

export default class MatchSession extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare subscriptionType: 'one_match' | 'one_night' | null

  @column()
  declare status: SessionStatus

  @column.dateTime()
  declare scheduledAt: DateTime | null

  @column.dateTime()
  declare startedAt: DateTime | null

  @column.dateTime()
  declare completedAt: DateTime | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @hasMany(() => Match, { foreignKey: 'sessionId' })
  declare matches: HasMany<typeof Match>
}
