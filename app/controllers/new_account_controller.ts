import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import UserTransformer from '#transformers/user_transformer'
import mail from '@adonisjs/mail/services/main'
import env from '#start/env'
import Balance from '#models/balance'


export default class NewAccountController {
  async store({ request, response }: HttpContext) {
    try {
      const { fullName, email, password, phoneNumber } = await request.validateUsing(signupValidator)

      // Check if user already exists
      const existingUser = await User.findBy('email', email)
      if (existingUser) {
        return response.status(400).json({
          success: false,
          message: 'User with this email already exists',
        })
      }

      // Generate 6 digit verification code
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString()

      const user = await User.create({
        fullName,
        email,
        password,
        phoneNumber,
        verificationCode,
        isEmailVerified: false,
      })

      // Send verification email
      try {
        await mail.send((message) => {
          message
            .to(email)
            .from('support@web3scribe.com', 'Web3Scribe Support')
            .subject('Verify your email')
            .text(`Hi ${fullName},\n\nYour verification code is: ${verificationCode}\n\nThis code expires in 10 minutes.`)
        })
        console.log('✅ Email sent to:', email)
      } catch (mailError: any) {
        // 👇 log the real mail error
        console.error('❌ Mail error:', mailError.message)
        console.error('❌ Mail error stack:', mailError.stack)
        // don't block registration if email fails
      }

      // Generate access token
      const token = await User.accessTokens.create(user)

      await Balance.create({
        userId: user.id,
        bitcoinBalance: 0,
        ethereumBalance: 0,
        usdcBalance: 0,
        usdtBalance: 0,
        rippleBalance: 0,
        binanceBalance: 0,
        tronBalance: 0,
        solanaBalance: 0,
      })

      return response.status(201).json({
        success: true,
        message: 'Account created successfully. Please check your email to verify your account.',
        data: {
          user: UserTransformer.transform(user),
          token: token.value!.release(),
        },
      })
    } catch (error) {
      console.error('Registration error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to create account',
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }

  async verifyEmail({ request, response }: HttpContext) {
    try {
      const { email, verificationCode } = request.only(['email', 'verificationCode'])

      const user = await User.query().where('email', email).first()

      if (!user) {
        return response.status(404).json({
          success: false,
          message: 'User not found',
        })
      }

      if (user.isEmailVerified) {
        return response.status(400).json({
          success: false,
          message: 'Email already verified',
        })
      }

      if (user.verificationCode !== verificationCode) {
        return response.status(400).json({
          success: false,
          message: 'Invalid verification code',
        })
      }

      // Mark as verified and clear code
      user.isEmailVerified = true
      user.verificationCode = null
      await user.save()

      return response.json({
        success: true,
        message: 'Email verified successfully',
      })
    } catch (error) {
      console.error('Verification error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to verify email',
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }

  async resendVerification({ request, response }: HttpContext) {
    try {
      const { email } = request.only(['email'])

      const user = await User.query().where('email', email).first()

      if (!user) {
        return response.status(404).json({
          success: false,
          message: 'User not found',
        })
      }

      if (user.isEmailVerified) {
        return response.status(400).json({
          success: false,
          message: 'Email already verified',
        })
      }

      // Generate new code
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString()
      user.verificationCode = verificationCode
      await user.save()

      // Resend email
      await mail.send((message) => {
        message
          .to(email)
          .from(env.get('MAIL_FROM_ADDRESS')!, env.get('MAIL_FROM_NAME')!)
          .subject('Verify your email address')
          .htmlView('verify_email', {
            fullName: user.fullName,
            verificationCode,
          })
      })

      return response.json({
        success: true,
        message: 'Verification code resent successfully',
      })
    } catch (error) {
      console.error('Resend verification error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to resend verification code',
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }
}