import env from '#start/env'

export default {
  /*
  |--------------------------------------------------------------------------
  | Application name
  |--------------------------------------------------------------------------
  */
  appName: 'YoyoMatch',

  /*
  |--------------------------------------------------------------------------
  | Application secret key
  |--------------------------------------------------------------------------
  */
  appKey: env.get('APP_KEY'),

  /*
  |--------------------------------------------------------------------------
  | HTTP settings
  |--------------------------------------------------------------------------
  */
  http: {
    generateRequestId: true,
    allowMethodSpoofing: false,
    useAsyncLocalStorage: true,
    cookie: {
      domain: '',
      path: '/',
      maxAge: '2h',
      httpOnly: true,
      secure: env.get('NODE_ENV') === 'production',
      sameSite: 'lax',
    },
    qs: {
      parse: {
        depth: 5,
        parameterLimit: 1000,
      },
      stringify: {
        depth: 5,
        arrayFormat: 'indices',
      },
    },
  },
}
