import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'match_sessions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.enum('subscription_type', ['one_match', 'one_night']).notNullable()
      table.enum('status', ['scheduled', 'matching', 'completed']).notNullable().defaultTo('scheduled')
      table.timestamp('scheduled_at', { useTz: true }).notNullable()
      table.timestamp('started_at', { useTz: true }).nullable()
      table.timestamp('completed_at', { useTz: true }).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable()

      table.index(['subscription_type', 'status'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
