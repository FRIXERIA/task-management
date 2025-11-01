/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import StatusesController from '#controllers/statuses_controller'
import TagsController from '#controllers/tags_controller'
import TasksController from '#controllers/tasks_controller'
import router from '@adonisjs/core/services/router'
router
  .group(() => {
    router.get('tasks', [TasksController, 'index']).as('tasks.index')
    router.get('tasks/:id', [TasksController, 'show']).as('tasks.show')
    router.post('tasks', [TasksController, 'store']).as('tasks.store')
    router.put('tasks/:id', [TasksController, 'update']).as('tasks.update')
    router.delete('tasks/:id', [TasksController, 'destroy']).as('tasks.destroy')
    router.get('statuses', [StatusesController, 'index']).as('statuses.index')
    router.get('tags', [TagsController, 'index']).as('tags.index')
  })
  .prefix('/api')
