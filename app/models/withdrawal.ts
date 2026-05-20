import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import User from './user.ts'
import type { BelongsTo } from "@adonisjs/lucid/types/relations"

export default  class Withdrawal extends BaseModel {
    @column({ isPrimary: true })
      declare id: number

      @column()
      declare userId: number

      @column()
      declare amount: number

      @column()
      declare coin: string

      @column()
      declare status: string

      @column()
      declare address: string

      @column()
      declare createdAt: Date

      @belongsTo(() => User)
      declare user: BelongsTo<typeof User>
}

