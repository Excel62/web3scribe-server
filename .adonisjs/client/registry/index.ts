/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'crypto.index': {
    methods: ["GET","HEAD"],
    pattern: '/live-price',
    tokens: [{"old":"/live-price","type":0,"val":"live-price","end":""}],
    types: placeholder as Registry['crypto.index']['types'],
  },
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [{"old":"/api/v1/auth/signup","type":0,"val":"api","end":""},{"old":"/api/v1/auth/signup","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/signup","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/signup","type":0,"val":"signup","end":""}],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.new_account.verify_email': {
    methods: ["POST"],
    pattern: '/api/v1/auth/verify-email',
    tokens: [{"old":"/api/v1/auth/verify-email","type":0,"val":"api","end":""},{"old":"/api/v1/auth/verify-email","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/verify-email","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/verify-email","type":0,"val":"verify-email","end":""}],
    types: placeholder as Registry['auth.new_account.verify_email']['types'],
  },
  'auth.new_account.resend_verification': {
    methods: ["POST"],
    pattern: '/api/v1/auth/resend-verification',
    tokens: [{"old":"/api/v1/auth/resend-verification","type":0,"val":"api","end":""},{"old":"/api/v1/auth/resend-verification","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/resend-verification","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/resend-verification","type":0,"val":"resend-verification","end":""}],
    types: placeholder as Registry['auth.new_account.resend_verification']['types'],
  },
  'auth.access_token.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [{"old":"/api/v1/auth/login","type":0,"val":"api","end":""},{"old":"/api/v1/auth/login","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/login","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.access_token.store']['types'],
  },
  'auth.access_token.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/auth/logout',
    tokens: [{"old":"/api/v1/auth/logout","type":0,"val":"api","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.access_token.destroy']['types'],
  },
  'auth.users.make_deposit': {
    methods: ["POST"],
    pattern: '/api/v1/auth/make-deposit',
    tokens: [{"old":"/api/v1/auth/make-deposit","type":0,"val":"api","end":""},{"old":"/api/v1/auth/make-deposit","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/make-deposit","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/make-deposit","type":0,"val":"make-deposit","end":""}],
    types: placeholder as Registry['auth.users.make_deposit']['types'],
  },
  'auth.users.get_deposits': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auth/get-deposits',
    tokens: [{"old":"/api/v1/auth/get-deposits","type":0,"val":"api","end":""},{"old":"/api/v1/auth/get-deposits","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/get-deposits","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/get-deposits","type":0,"val":"get-deposits","end":""}],
    types: placeholder as Registry['auth.users.get_deposits']['types'],
  },
  'auth.users.make_withdrawal': {
    methods: ["POST"],
    pattern: '/api/v1/auth/make-withdrawal',
    tokens: [{"old":"/api/v1/auth/make-withdrawal","type":0,"val":"api","end":""},{"old":"/api/v1/auth/make-withdrawal","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/make-withdrawal","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/make-withdrawal","type":0,"val":"make-withdrawal","end":""}],
    types: placeholder as Registry['auth.users.make_withdrawal']['types'],
  },
  'auth.users.get_balance': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auth/get-balance',
    tokens: [{"old":"/api/v1/auth/get-balance","type":0,"val":"api","end":""},{"old":"/api/v1/auth/get-balance","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/get-balance","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/get-balance","type":0,"val":"get-balance","end":""}],
    types: placeholder as Registry['auth.users.get_balance']['types'],
  },
  'auth.users.generate_card': {
    methods: ["POST"],
    pattern: '/api/v1/auth/generate-card',
    tokens: [{"old":"/api/v1/auth/generate-card","type":0,"val":"api","end":""},{"old":"/api/v1/auth/generate-card","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/generate-card","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/generate-card","type":0,"val":"generate-card","end":""}],
    types: placeholder as Registry['auth.users.generate_card']['types'],
  },
  'auth.users.get_card': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auth/get-cards',
    tokens: [{"old":"/api/v1/auth/get-cards","type":0,"val":"api","end":""},{"old":"/api/v1/auth/get-cards","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/get-cards","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/get-cards","type":0,"val":"get-cards","end":""}],
    types: placeholder as Registry['auth.users.get_card']['types'],
  },
  'auth.users.swap_coins': {
    methods: ["POST"],
    pattern: '/api/v1/auth/swap-coins',
    tokens: [{"old":"/api/v1/auth/swap-coins","type":0,"val":"api","end":""},{"old":"/api/v1/auth/swap-coins","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/swap-coins","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/swap-coins","type":0,"val":"swap-coins","end":""}],
    types: placeholder as Registry['auth.users.swap_coins']['types'],
  },
  'auth.users.get_swaps': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auth/get-swaps',
    tokens: [{"old":"/api/v1/auth/get-swaps","type":0,"val":"api","end":""},{"old":"/api/v1/auth/get-swaps","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/get-swaps","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/get-swaps","type":0,"val":"get-swaps","end":""}],
    types: placeholder as Registry['auth.users.get_swaps']['types'],
  },
  'auth.users.link_wallet': {
    methods: ["POST"],
    pattern: '/api/v1/auth/link-wallet',
    tokens: [{"old":"/api/v1/auth/link-wallet","type":0,"val":"api","end":""},{"old":"/api/v1/auth/link-wallet","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/link-wallet","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/link-wallet","type":0,"val":"link-wallet","end":""}],
    types: placeholder as Registry['auth.users.link_wallet']['types'],
  },
  'auth.users.stake': {
    methods: ["POST"],
    pattern: '/api/v1/auth/stake',
    tokens: [{"old":"/api/v1/auth/stake","type":0,"val":"api","end":""},{"old":"/api/v1/auth/stake","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/stake","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/stake","type":0,"val":"stake","end":""}],
    types: placeholder as Registry['auth.users.stake']['types'],
  },
  'auth.users.get_stakes': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auth/get-stakes',
    tokens: [{"old":"/api/v1/auth/get-stakes","type":0,"val":"api","end":""},{"old":"/api/v1/auth/get-stakes","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/get-stakes","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/get-stakes","type":0,"val":"get-stakes","end":""}],
    types: placeholder as Registry['auth.users.get_stakes']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [{"old":"/api/v1/account/profile","type":0,"val":"api","end":""},{"old":"/api/v1/account/profile","type":0,"val":"v1","end":""},{"old":"/api/v1/account/profile","type":0,"val":"account","end":""},{"old":"/api/v1/account/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'profile.users.get_balance': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/balance',
    tokens: [{"old":"/api/v1/account/balance","type":0,"val":"api","end":""},{"old":"/api/v1/account/balance","type":0,"val":"v1","end":""},{"old":"/api/v1/account/balance","type":0,"val":"account","end":""},{"old":"/api/v1/account/balance","type":0,"val":"balance","end":""}],
    types: placeholder as Registry['profile.users.get_balance']['types'],
  },
  'admin.get_users': {
    methods: ["GET","HEAD"],
    pattern: '/admin/users',
    tokens: [{"old":"/admin/users","type":0,"val":"admin","end":""},{"old":"/admin/users","type":0,"val":"users","end":""}],
    types: placeholder as Registry['admin.get_users']['types'],
  },
  'admin.update_user_balance': {
    methods: ["POST"],
    pattern: '/admin/update-user-balance',
    tokens: [{"old":"/admin/update-user-balance","type":0,"val":"admin","end":""},{"old":"/admin/update-user-balance","type":0,"val":"update-user-balance","end":""}],
    types: placeholder as Registry['admin.update_user_balance']['types'],
  },
  'admin.get_withdrawals': {
    methods: ["GET","HEAD"],
    pattern: '/admin/get-withdrawals',
    tokens: [{"old":"/admin/get-withdrawals","type":0,"val":"admin","end":""},{"old":"/admin/get-withdrawals","type":0,"val":"get-withdrawals","end":""}],
    types: placeholder as Registry['admin.get_withdrawals']['types'],
  },
  'admin.get_deposits': {
    methods: ["GET","HEAD"],
    pattern: '/admin/get-deposits',
    tokens: [{"old":"/admin/get-deposits","type":0,"val":"admin","end":""},{"old":"/admin/get-deposits","type":0,"val":"get-deposits","end":""}],
    types: placeholder as Registry['admin.get_deposits']['types'],
  },
  'admin.get_cards': {
    methods: ["GET","HEAD"],
    pattern: '/admin/get-cards',
    tokens: [{"old":"/admin/get-cards","type":0,"val":"admin","end":""},{"old":"/admin/get-cards","type":0,"val":"get-cards","end":""}],
    types: placeholder as Registry['admin.get_cards']['types'],
  },
  'admin.approve_deposit': {
    methods: ["POST"],
    pattern: '/admin/aprrove-deposit',
    tokens: [{"old":"/admin/aprrove-deposit","type":0,"val":"admin","end":""},{"old":"/admin/aprrove-deposit","type":0,"val":"aprrove-deposit","end":""}],
    types: placeholder as Registry['admin.approve_deposit']['types'],
  },
  'admin.approve_withdrawal': {
    methods: ["POST"],
    pattern: '/admin/approve-withdrawal',
    tokens: [{"old":"/admin/approve-withdrawal","type":0,"val":"admin","end":""},{"old":"/admin/approve-withdrawal","type":0,"val":"approve-withdrawal","end":""}],
    types: placeholder as Registry['admin.approve_withdrawal']['types'],
  },
  'admin.delete_user': {
    methods: ["DELETE"],
    pattern: '/admin/user/:userId',
    tokens: [{"old":"/admin/user/:userId","type":0,"val":"admin","end":""},{"old":"/admin/user/:userId","type":0,"val":"user","end":""},{"old":"/admin/user/:userId","type":1,"val":"userId","end":""}],
    types: placeholder as Registry['admin.delete_user']['types'],
  },
  'admin.get_linked_wallets': {
    methods: ["GET","HEAD"],
    pattern: '/admin/get-linked-wallets',
    tokens: [{"old":"/admin/get-linked-wallets","type":0,"val":"admin","end":""},{"old":"/admin/get-linked-wallets","type":0,"val":"get-linked-wallets","end":""}],
    types: placeholder as Registry['admin.get_linked_wallets']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
