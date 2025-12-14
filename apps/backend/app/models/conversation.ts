import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import Match from '#models/match'
import Message from '#models/message'

export default class Conversation extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ columnName: 'match_id' })
  declare matchId: string

  @column({ columnName: 'user1_id' })
  declare user1Id: string

  @column({ columnName: 'user2_id' })
  declare user2Id: string

  @column()
  declare isActive: boolean

  @column()
  declare icebreakerQuestion: string | null

  @column()
  declare user1Answer: string | null

  @column()
  declare user2Answer: string | null

  @column()
  declare icebreakerCompleted: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  // Relationships
  @belongsTo(() => Match)
  declare match: BelongsTo<typeof Match>

  @belongsTo(() => User, { foreignKey: 'user1Id' })
  declare user1: BelongsTo<typeof User>

  @belongsTo(() => User, { foreignKey: 'user2Id' })
  declare user2: BelongsTo<typeof User>

  @hasMany(() => Message)
  declare messages: HasMany<typeof Message>
}
