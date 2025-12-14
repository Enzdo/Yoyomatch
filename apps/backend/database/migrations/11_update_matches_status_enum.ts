import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'matches'

  async up() {
    // Drop the old enum constraint and add new one with more statuses
    this.schema.raw(`
      ALTER TABLE matches DROP CONSTRAINT IF EXISTS matches_status_check;
      ALTER TABLE matches ADD CONSTRAINT matches_status_check 
        CHECK (status IN ('pending', 'user1_accepted', 'user2_accepted', 'matched', 'one_rejected', 'both_rejected', 'expired', 'accepted', 'rejected'));
    `)
  }

  async down() {
    this.schema.raw(`
      ALTER TABLE matches DROP CONSTRAINT IF EXISTS matches_status_check;
      ALTER TABLE matches ADD CONSTRAINT matches_status_check 
        CHECK (status IN ('pending', 'accepted', 'rejected', 'expired'));
    `)
  }
}
