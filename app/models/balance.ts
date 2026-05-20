import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import User from './user.ts'
import type { BelongsTo } from "@adonisjs/lucid/types/relations"

export default class Balance extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare bitcoinBalance: number

  @column()
  declare ethereumBalance: number

  @column()
  declare usdcBalance: number

  @column()
  declare rippleBalance: number

  @column()
  declare solanaBalance: number

  @column()
  declare binanceBalance: number

  @column()
  declare usdtBalance: number

  @column()
  declare tronBalance: number

  @column()
  declare dogeBalance: number

  @column()
  declare createdAt: Date

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

}