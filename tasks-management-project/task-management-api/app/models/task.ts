import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column,  } from '@adonisjs/lucid/orm'
import  type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Tag from './tag.js'
import Status from './status.js'

export default class Task extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare tagId: number

  @column()
  declare description: string

  @column()
  declare statusId: number

  @column()
  declare priority: number

  @column.date()
  declare dueDate: DateTime

  @belongsTo(()=> Tag)
  declare tag:BelongsTo<typeof Tag>

  @belongsTo(()=> Status)
  declare status: BelongsTo<typeof Status>
}