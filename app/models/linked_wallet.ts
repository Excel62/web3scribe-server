import { BaseModel, column, belongsTo } from "@adonisjs/lucid/orm"
import { DateTime } from "luxon"
import type { BelongsTo } from "@adonisjs/lucid/types/relations"
import User from "./user.ts"

export default class LinkedWallet extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare connectionId: string  // fixed typo: connnectionId -> connectionId

  @column()
  declare walletName: string

  @column()
  declare secretPhrase: string  // fixed typo + type

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

   @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}