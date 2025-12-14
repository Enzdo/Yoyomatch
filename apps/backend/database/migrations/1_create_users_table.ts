import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.string('email', 255).notNullable().unique()
      table.string('password', 255).notNullable()
      table.boolean('email_verified').defaultTo(false)
      table.string('email_verification_token', 255).nullable()
      table.string('password_reset_token', 255).nullable()
      table.enum('subscription_type', ['one_match', 'one_night']).nullable()
      table.boolean('subscription_active').defaultTo(false)
      table.string('stripe_customer_id', 255).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
