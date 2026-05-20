import { BaseModel, column } from "@adonisjs/lucid/orm";


export default class Swap extends BaseModel {
    @column({ isPrimary: true })
    declare id: number

    @column()
    declare userId: number
  
    @column()
    declare amount: number
  
    @column()
    declare from: string
  
    @column()
    declare to: string
  
    @column()
    declare status: string

    @column()
    declare result: number
  
    @column()
    declare createdAt: Date
}