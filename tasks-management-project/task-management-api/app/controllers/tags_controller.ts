import Tag from '#models/tag'
import type { HttpContext } from '@adonisjs/core/http'

export default class TagsController {
  async index({ response }: HttpContext) {
    try {
      const tags = await Tag.all()
      response.ok(tags)
    } catch (error) {
      response.internalServerError({ message: 'Failed to fetch tags' })
    }
  }
}
