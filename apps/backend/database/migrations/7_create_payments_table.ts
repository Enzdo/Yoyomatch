import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'payments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.string('stripe_payment_id', 255).notNullable()
      table.string('stripe_customer_id', 255).notNullable()
      table.enum('type', ['subscription', 'hotel_upsell', 'email_advice', 'call_advice']).notNullable()
      table.integer('amount').notNullable()
      table.string('currency', 3).notNullable().defaultTo('eur')
      table.enum('status', ['pending', 'completed', 'failed', 'refunded']).notNullable().defaultTo('pending')
      table.jsonb('metadata').nullable()
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable()

      table.index(['user_id'])
      table.index(['stripe_payment_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
