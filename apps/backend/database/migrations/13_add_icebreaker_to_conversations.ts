import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'conversations'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.text('icebreaker_question').nullable()
      table.text('user1_answer').nullable()
      table.text('user2_answer').nullable()
      table.boolean('icebreaker_completed').defaultTo(false)
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('icebreaker_question')
      table.dropColumn('user1_answer')
      table.dropColumn('user2_answer')
      table.dropColumn('icebreaker_completed')
    })
  }
}
