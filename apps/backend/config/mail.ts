import env from '#start/env'
import { defineConfig, transports } from '@adonisjs/mail'

const mailConfig = defineConfig({
  default: 'mailgun',
  mailers: {
    mailgun: transports.mailgun({
      key: env.get('MAILGUN_API_KEY', ''),
      baseUrl: 'https://api.eu.mailgun.net',
      domain: env.get('MAILGUN_DOMAIN', ''),
    }),
  },
  from: {
    address: env.get('MAIL_FROM_ADDRESS'),
    name: env.get('MAIL_FROM_NAME'),
  },
})

export default mailConfig

declare module '@adonisjs/mail/types' {
  export interface MailersList extends InferMailers<typeof mailConfig> {}
}
