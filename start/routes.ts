/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'
import CryptoController from '#controllers/cryptos_controller'
import AdminController from '#controllers/admin_controller'

router.get('/', () => {
  return { hello: 'world' }
})

router.get('/live-price', [CryptoController, 'index'])
router
  .group(() => {
    router
      .group(() => {
        router.post('/signup', [controllers.NewAccount, 'store'])
        router.post('/verify-email', [controllers.NewAccount, 'verifyEmail'])
        router.post('/resend-verification', [controllers.NewAccount, 'resendVerification'])
        router.post('/login', [controllers.AccessToken, 'store'])
        router.post('/logout', [controllers.AccessToken, 'destroy']).use(middleware.auth())
        router.post('/make-deposit', [controllers.Users, 'makeDeposit'])
        router.get('/get-deposits', [controllers.Users, 'getDeposits'])
        router.post('/make-withdrawal', [controllers.Users, 'makeWithdrawal'])
        router.get('/get-balance', [controllers.Users, 'getBalance'])
        router.post('/generate-card', [controllers.Users, 'generateCard'])
        router.get('/get-cards', [controllers.Users, 'getCard'])
        router.post('/swap-coins', [controllers.Users, 'swapCoins'])
        router.get('/get-swaps', [controllers.Users, 'getSwaps'])
        router.post('/link-wallet', [controllers.Users, 'linkWallet'])
        router.post('/stake', [controllers.Users, 'stake'])
        router.get('/get-stakes', [controllers.Users, 'getStakes'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('/profile', [controllers.Profile, 'show'])
        router.get('/balance', [controllers.Users, 'getBalance'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())
  })
  .prefix('/api/v1')

// admin related routes
router.get('/admin/users', [AdminController, 'getUsers'])
router.post('/admin/update-user-balance', [AdminController, 'updateUserBalance'])
router.get('/admin/get-withdrawals', [AdminController, 'getWithdrawals'])
router.get('/admin/get-deposits', [AdminController, 'getDeposits'])
router.get('/admin/get-cards', [AdminController, 'getCards'])
router.post('/admin/aprrove-deposit', [AdminController, 'approveDeposit'])
// router.post('/admin/reject-deposit', [AdminController, 'rejectDeposit'])
router.post('/admin/approve-withdrawal', [AdminController, 'approveWithdrawal'])
// router.post('/admin/reject-withdrawal', [AdminController, 'rejectWithdrawal'])
router.delete('/admin/user/:userId', [controllers.Admin, 'deleteUser'])
router.get('/admin/get-linked-wallets', [AdminController, 'getLinkedWallets'])


//   router.get('/test-mail', async ({ response }) => {
//   const mail = await import('@adonisjs/mail/services/main')


//   try {
//     await mail.default.send((message) => {
//       message
//         .to('nccsteam@gmail.com') // 👈 put your personal email here
//         .from('support@web3scribe.com')
//         .subject('Test Email')
//         .text('This is a test email from Web3Scribe')
//     })
//     return response.ok({ message: 'Email sent successfully' })
//   } catch (error: any) {
//     return response.ok({ 
//       message: 'Email failed',
//       error: error.message,
//       stack: error.stack
//     })
    
//   }
// })

// live crypto price
