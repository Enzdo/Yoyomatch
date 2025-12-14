import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

export default class Profile extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare userId: string

  @column()
  declare firstName: string

  @column.date()
  declare birthDate: DateTime

  @column()
  declare gender: 'male' | 'female' | 'non_binary' | 'other'

  @column()
  declare lookingFor: 'love' | 'casual' | 'both'

  @column({
    prepare: (value: string[]) => JSON.stringify(value),
    consume: (value: string) => typeof value === 'string' ? JSON.parse(value) : value,
  })
  declare genderPreference: string[]

  @column()
  declare ageRangeMin: number

  @column()
  declare ageRangeMax: number

  @column()
  declare city: string

  @column()
  declare country: string

  @column()
  declare bio: string | null

  @column()
  declare photoUrl: string | null

  @column({
    prepare: (value: string[]) => JSON.stringify(value),
    consume: (value: string) => typeof value === 'string' ? JSON.parse(value) : value,
  })
  declare photos: string[]

  @column({
    prepare: (value: any) => JSON.stringify(value),
    consume: (value: string) => typeof value === 'string' ? JSON.parse(value) : value,
  })
  declare socialLinks: {
    instagram?: string
    twitter?: string
    linkedin?: string
    tiktok?: string
    snapchat?: string
    website?: string
  }

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
