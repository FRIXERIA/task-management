import Tag from '#models/tag'
import Task from '#models/task'
import type { HttpContext } from '@adonisjs/core/http'

export default class TasksController {
    async index({ response }: HttpContext) {
         const tasks = await Task.query().preload('tag').preload('status')
         response.ok(tasks)
    }
    async show({ params, response }: HttpContext) {
       try {
         const task = await Task.findOrFail(params.id)
        response.ok(task)
       } catch (error) {
        response.notFound({ message: 'Task not found' })
       }
    }
    async store({ request, response }: HttpContext) {
        const data = request.all()
        const task = await Task.create(data)
        response.ok(task)
    }
    async update({ params, request, response }: HttpContext) {
        try {
            const task = await Task.findOrFail(params.id)
            const data = request.all()
            task.title = data.title
            task.description = data.description
            task.tagId = data.tagId
            task.statusId = data.statusId
            task.priority = data.priority
            task.dueDate = data.dueDate
            await task?.save()
            response.ok(task)
        } catch (error) {
            response.notFound({ message: 'Task not found' })
        }
    }
    async destroy({ params, response }: HttpContext) {
        try {
             const task = await Task.findOrFail(params.id)
             await task.delete()
             response.ok({ message: 'Task deleted successfully' })
        } catch (error) {
            response.notFound({ message: 'Task not found' })
        }
       
    }
}