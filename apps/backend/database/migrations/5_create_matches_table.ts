import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'matches'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('session_id').notNullable().references('id').inTable('match_sessions').onDelete('CASCADE')
      table.uuid('user1_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.uuid('user2_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.decimal('compatibility_score', 5, 2).notNullable()
      table.enum('status', ['pending', 'accepted', 'rejected', 'expired']).notNullable().defaultTo('pending')
      table.enum('user1_response', ['accept', 'reject']).nullable()
      table.enum('user2_response', ['accept', 'reject']).nullable()
      table.timestamp('user1_responded_at', { useTz: true }).nullable()
      table.timestamp('user2_responded_at', { useTz: true }).nullable()
      table.boolean('is_second_round').defaultTo(false)
      table.timestamp('revealed_at', { useTz: true }).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable()

      table.index(['user1_id', 'status'])
      table.index(['user2_id', 'status'])
      table.index(['session_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
