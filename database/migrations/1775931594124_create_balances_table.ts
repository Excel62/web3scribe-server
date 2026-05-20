import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'balances'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().references('id').inTable('users')
       table.decimal('bitcoin_balance', 20, 8).defaultTo(0)
       table.decimal('ethereum_balance', 20, 8).defaultTo(0)
      table.decimal('usdc_balance', 20, 8).defaultTo(0)
       table.decimal('ripple_balance', 20, 8).defaultTo(0)
      table.decimal('solana_balance', 20, 8).defaultTo(0)
      table.decimal('binance_balance', 20, 8).defaultTo(0)
      table.decimal('usdt_balance', 20, 8).defaultTo(0)
      table.decimal('tron_balance', 20, 8).defaultTo(0)
      //  table.decimal('doge_balance', 20, 8).defaultTo(0).alter()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}