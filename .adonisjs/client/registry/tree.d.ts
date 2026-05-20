/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  crypto: {
    index: typeof routes['crypto.index']
  }
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
      verifyEmail: typeof routes['auth.new_account.verify_email']
      resendVerification: typeof routes['auth.new_account.resend_verification']
    }
    accessToken: {
      store: typeof routes['auth.access_token.store']
      destroy: typeof routes['auth.access_token.destroy']
    }
    users: {
      makeDeposit: typeof routes['auth.users.make_deposit']
      getDeposits: typeof routes['auth.users.get_deposits']
      makeWithdrawal: typeof routes['auth.users.make_withdrawal']
      getBalance: typeof routes['auth.users.get_balance']
      generateCard: typeof routes['auth.users.generate_card']
      getCard: typeof routes['auth.users.get_card']
      swapCoins: typeof routes['auth.users.swap_coins']
      getSwaps: typeof routes['auth.users.get_swaps']
      linkWallet: typeof routes['auth.users.link_wallet']
      stake: typeof routes['auth.users.stake']
      getStakes: typeof routes['auth.users.get_stakes']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    users: {
      getBalance: typeof routes['profile.users.get_balance']
    }
  }
  admin: {
    getUsers: typeof routes['admin.get_users']
    updateUserBalance: typeof routes['admin.update_user_balance']
    getWithdrawals: typeof routes['admin.get_withdrawals']
    getDeposits: typeof routes['admin.get_deposits']
    getCards: typeof routes['admin.get_cards']
    approveDeposit: typeof routes['admin.approve_deposit']
    approveWithdrawal: typeof routes['admin.approve_withdrawal']
    deleteUser: typeof routes['admin.delete_user']
    getLinkedWallets: typeof routes['admin.get_linked_wallets']
  }
}
