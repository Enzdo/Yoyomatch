import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: unknown, ctx: HttpContext) {
    const err = error as Error & { status?: number; code?: string }

    // Handle validation errors
    if (err.code === 'E_VALIDATION_ERROR') {
      return ctx.response.status(422).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Erreur de validation',
          details: (err as any).messages,
        },
      })
    }

    // Handle 404
    if (err.status === 404) {
      return ctx.response.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Ressource non trouvée',
        },
      })
    }

    // Handle other errors
    return ctx.response.status(err.status || 500).json({
      success: false,
      error: {
        code: err.code || 'INTERNAL_ERROR',
        message: this.debug ? err.message : 'Une erreur est survenue',
      },
    })
  }

  /**
   * The method is used to report error to the logging service or
   * the third party error monitoring service.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
