import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany, hasOne } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import MatchSession from '#models/match_session'
import Refusal from '#models/refusal'
import Conversation from '#models/conversation'

export type MatchStatus = 
  | 'pending' 
  | 'user1_accepted' 
  | 'user2_accepted' 
  | 'matched' 
  | 'one_rejected' 
  | 'both_rejected' 
  | 'expired'

export default class Match extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ columnName: 'session_id' })
  declare sessionId: string

  @column({ columnName: 'user1_id' })
  declare user1Id: string

  @column({ columnName: 'user2_id' })
  declare user2Id: string

  @column()
  declare compatibilityScore: number

  @column()
  declare status: MatchStatus

  @column({ columnName: 'user1_response' })
  declare user1Response: 'accept' | 'reject' | null

  @column({ columnName: 'user2_response' })
  declare user2Response: 'accept' | 'reject' | null

  @column.dateTime({ columnName: 'user1_responded_at' })
  declare user1RespondedAt: DateTime | null

  @column.dateTime({ columnName: 'user2_responded_at' })
  declare user2RespondedAt: DateTime | null

  @column()
  declare isSecondRound: boolean

  @column.dateTime()
  declare matchedAt: DateTime | null

  @column.dateTime()
  declare revealedAt: DateTime | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, { foreignKey: 'user1Id' })
  declare user1: BelongsTo<typeof User>

  @belongsTo(() => User, { foreignKey: 'user2Id' })
  declare user2: BelongsTo<typeof User>

  @belongsTo(() => MatchSession, { foreignKey: 'sessionId' })
  declare session: BelongsTo<typeof MatchSession>

  @hasMany(() => Refusal)
  declare refusals: HasMany<typeof Refusal>

  @hasOne(() => Conversation)
  declare conversation: HasOne<typeof Conversation>
}
