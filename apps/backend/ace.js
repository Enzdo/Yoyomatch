/*
|--------------------------------------------------------------------------
| JavaScript entrypoint for running ace commands
|--------------------------------------------------------------------------
*/

process.env.TZ = 'UTC'

await import('./bin/console.ts')
