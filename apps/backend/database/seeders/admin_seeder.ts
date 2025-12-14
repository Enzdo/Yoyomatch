import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import Profile from '#models/profile'
import { DateTime } from 'luxon'

export default class AdminSeeder extends BaseSeeder {
  async run() {
    console.log('🛡️ Creating admin account...')

    const email = 'admin@yoyomatch.com'
    const password = 'password123'

    // Check if admin already exists
    let admin = await User.findBy('email', email)

    if (!admin) {
      admin = await User.create({
        email,
        password,
        emailVerified: true,
        subscriptionType: 'one_match',
        subscriptionActive: true,
        role: 'admin',
      })
      console.log(`✅ Created admin user: ${email}`)
    } else {
      admin.role = 'admin'
      await admin.save()
      console.log(`📝 Updated existing user to admin: ${email}`)
    }

    // Create profile for admin if not exists
    let profile = await Profile.findBy('userId', admin.id)
    if (!profile) {
      await Profile.create({
        userId: admin.id,
        firstName: 'Admin',
        birthDate: DateTime.fromISO('1990-01-01'),
        gender: 'non_binary',
        lookingFor: 'both',
        genderPreference: ['male', 'female', 'non_binary'],
        city: 'Paris',
        country: 'France',
        bio: 'Compte administrateur système.',
        ageRangeMin: 18,
        ageRangeMax: 99,
      })
      console.log(`  ✅ Created admin profile`)
    }
  }
}
