import { BaseModel, column } from "@adonisjs/lucid/orm";


export default class Card extends BaseModel {

    @column({ isPrimary: true })
      declare id: number

      @column()
      declare userId: number

      @column()
      declare cardNumber: string

      @column()
      declare cardExpiry: string

      @column()
      declare cardCvv: string

      @column()
      declare cardName: string
}