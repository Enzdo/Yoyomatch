/*
|--------------------------------------------------------------------------
| Environment variables service
|--------------------------------------------------------------------------
*/

import { Env } from '@adonisjs/core/env'

export default await Env.create(new URL('../', import.meta.url), {
  NODE_ENV: Env.schema.enum(['development', 'production', 'test'] as const),
  PORT: Env.schema.number(),
  HOST: Env.schema.string({ format: 'host' }),
  LOG_LEVEL: Env.schema.string(),
  APP_KEY: Env.schema.string(),

  /*
  |----------------------------------------------------------
  | Variables for configuring database connection
  |----------------------------------------------------------
  */
  DB_HOST: Env.schema.string.optional(),
  DB_PORT: Env.schema.number.optional(),
  DB_USER: Env.schema.string.optional(),
  DB_PASSWORD: Env.schema.string.optional(),
  DB_DATABASE: Env.schema.string.optional(),

  /*
  |----------------------------------------------------------
  | Variables for configuring session package
  |----------------------------------------------------------
  */
  SESSION_DRIVER: Env.schema.enum(['cookie', 'memory'] as const),

  /*
  |----------------------------------------------------------
  | Variables for configuring mail
  |----------------------------------------------------------
  */
  MAIL_DRIVER: Env.schema.enum(['mailgun', 'sendgrid', 'smtp'] as const),
  MAILGUN_API_KEY: Env.schema.string.optional(),
  MAILGUN_DOMAIN: Env.schema.string.optional(),
  SENDGRID_API_KEY: Env.schema.string.optional(),
  MAIL_FROM_ADDRESS: Env.schema.string(),
  MAIL_FROM_NAME: Env.schema.string(),

  /*
  |----------------------------------------------------------
  | Variables for Stripe
  |----------------------------------------------------------
  */
  STRIPE_SECRET_KEY: Env.schema.string(),
  STRIPE_WEBHOOK_SECRET: Env.schema.string(),
  STRIPE_PRICE_ONE_MATCH: Env.schema.string(),
  STRIPE_PRICE_ONE_NIGHT: Env.schema.string(),
  STRIPE_PRICE_HOTEL_UPSELL: Env.schema.string.optional(),
  STRIPE_PRICE_EMAIL_ADVICE: Env.schema.string.optional(),
  STRIPE_PRICE_CALL_ADVICE: Env.schema.string.optional(),

  /*
  |----------------------------------------------------------
  | App URLs
  |----------------------------------------------------------
  */
  APP_URL: Env.schema.string(),

  /*
  |----------------------------------------------------------
  | Variables for Ally (Social Auth)
  |----------------------------------------------------------
  */
  GOOGLE_CLIENT_ID: Env.schema.string(),
  GOOGLE_CLIENT_SECRET: Env.schema.string(),
})
