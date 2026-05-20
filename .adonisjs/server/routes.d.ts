import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'crypto.index': { paramsTuple?: []; params?: {} }
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.new_account.verify_email': { paramsTuple?: []; params?: {} }
    'auth.new_account.resend_verification': { paramsTuple?: []; params?: {} }
    'auth.access_token.store': { paramsTuple?: []; params?: {} }
    'auth.access_token.destroy': { paramsTuple?: []; params?: {} }
    'auth.users.make_deposit': { paramsTuple?: []; params?: {} }
    'auth.users.get_deposits': { paramsTuple?: []; params?: {} }
    'auth.users.make_withdrawal': { paramsTuple?: []; params?: {} }
    'auth.users.get_balance': { paramsTuple?: []; params?: {} }
    'auth.users.generate_card': { paramsTuple?: []; params?: {} }
    'auth.users.get_card': { paramsTuple?: []; params?: {} }
    'auth.users.swap_coins': { paramsTuple?: []; params?: {} }
    'auth.users.get_swaps': { paramsTuple?: []; params?: {} }
    'auth.users.link_wallet': { paramsTuple?: []; params?: {} }
    'auth.users.stake': { paramsTuple?: []; params?: {} }
    'auth.users.get_stakes': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.users.get_balance': { paramsTuple?: []; params?: {} }
    'admin.get_users': { paramsTuple?: []; params?: {} }
    'admin.update_user_balance': { paramsTuple?: []; params?: {} }
    'admin.get_withdrawals': { paramsTuple?: []; params?: {} }
    'admin.get_deposits': { paramsTuple?: []; params?: {} }
    'admin.get_cards': { paramsTuple?: []; params?: {} }
    'admin.approve_deposit': { paramsTuple?: []; params?: {} }
    'admin.approve_withdrawal': { paramsTuple?: []; params?: {} }
    'admin.delete_user': { paramsTuple: [ParamValue]; params: {'userId': ParamValue} }
    'admin.get_linked_wallets': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'crypto.index': { paramsTuple?: []; params?: {} }
    'auth.users.get_deposits': { paramsTuple?: []; params?: {} }
    'auth.users.get_balance': { paramsTuple?: []; params?: {} }
    'auth.users.get_card': { paramsTuple?: []; params?: {} }
    'auth.users.get_swaps': { paramsTuple?: []; params?: {} }
    'auth.users.get_stakes': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.users.get_balance': { paramsTuple?: []; params?: {} }
    'admin.get_users': { paramsTuple?: []; params?: {} }
    'admin.get_withdrawals': { paramsTuple?: []; params?: {} }
    'admin.get_deposits': { paramsTuple?: []; params?: {} }
    'admin.get_cards': { paramsTuple?: []; params?: {} }
    'admin.get_linked_wallets': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'crypto.index': { paramsTuple?: []; params?: {} }
    'auth.users.get_deposits': { paramsTuple?: []; params?: {} }
    'auth.users.get_balance': { paramsTuple?: []; params?: {} }
    'auth.users.get_card': { paramsTuple?: []; params?: {} }
    'auth.users.get_swaps': { paramsTuple?: []; params?: {} }
    'auth.users.get_stakes': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.users.get_balance': { paramsTuple?: []; params?: {} }
    'admin.get_users': { paramsTuple?: []; params?: {} }
    'admin.get_withdrawals': { paramsTuple?: []; params?: {} }
    'admin.get_deposits': { paramsTuple?: []; params?: {} }
    'admin.get_cards': { paramsTuple?: []; params?: {} }
    'admin.get_linked_wallets': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.new_account.verify_email': { paramsTuple?: []; params?: {} }
    'auth.new_account.resend_verification': { paramsTuple?: []; params?: {} }
    'auth.access_token.store': { paramsTuple?: []; params?: {} }
    'auth.access_token.destroy': { paramsTuple?: []; params?: {} }
    'auth.users.make_deposit': { paramsTuple?: []; params?: {} }
    'auth.users.make_withdrawal': { paramsTuple?: []; params?: {} }
    'auth.users.generate_card': { paramsTuple?: []; params?: {} }
    'auth.users.swap_coins': { paramsTuple?: []; params?: {} }
    'auth.users.link_wallet': { paramsTuple?: []; params?: {} }
    'auth.users.stake': { paramsTuple?: []; params?: {} }
    'admin.update_user_balance': { paramsTuple?: []; params?: {} }
    'admin.approve_deposit': { paramsTuple?: []; params?: {} }
    'admin.approve_withdrawal': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'admin.delete_user': { paramsTuple: [ParamValue]; params: {'userId': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}