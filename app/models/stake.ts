import { BaseModel, column,belongsTo } from "@adonisjs/lucid/orm";
import type { BelongsTo } from "@adonisjs/lucid/types/relations";
import User from "./user.ts";

export default class Stake extends BaseModel {
    @column({ isPrimary: true })
    declare id: number

    @column()
    declare userId: number

    @column()
    declare stakeAmount: number

    @column()
    declare coinStaked: string

    @column()
    declare duration: number

    @column()
    declare percentagePerDay: number

    @belongsTo(() => User)
    declare user: BelongsTo<typeof User>
}