import Status from '#models/status'
import type { HttpContext } from '@adonisjs/core/http'

export default class StatusesController {
  async index({ response }: HttpContext) {
    try {
      const statuses = await Status.all()
      response.ok(statuses)
    } catch (error) {
      response.internalServerError({ message: 'Failed to fetch statuses' })
    }
  }
}
