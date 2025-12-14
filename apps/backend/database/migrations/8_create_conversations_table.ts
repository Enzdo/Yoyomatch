import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'conversations'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('match_id').references('id').inTable('matches').onDelete('CASCADE')
      table.uuid('user1_id').references('id').inTable('users').onDelete('CASCADE')
      table.uuid('user2_id').references('id').inTable('users').onDelete('CASCADE')
      table.boolean('is_active').defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
