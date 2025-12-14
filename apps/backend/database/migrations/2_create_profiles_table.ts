import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'profiles'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.string('first_name', 100).notNullable()
      table.date('birth_date').notNullable()
      table.enum('gender', ['male', 'female', 'non_binary', 'other']).notNullable()
      table.enum('looking_for', ['love', 'casual', 'both']).notNullable()
      table.jsonb('gender_preference').notNullable()
      table.integer('age_range_min').notNullable().defaultTo(18)
      table.integer('age_range_max').notNullable().defaultTo(99)
      table.string('city', 100).notNullable()
      table.string('country', 100).notNullable()
      table.text('bio').nullable()
      table.string('photo_url', 500).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable()

      table.unique(['user_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
