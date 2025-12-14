import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'messages'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('conversation_id').references('id').inTable('conversations').onDelete('CASCADE')
      table.uuid('sender_id').references('id').inTable('users').onDelete('CASCADE')
      table.text('content').notNullable()
      table.boolean('is_read').defaultTo(false)
      table.timestamp('read_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
