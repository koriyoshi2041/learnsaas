import { sendEmail } from './index'
import WelcomeEmail from '@/emails/welcome'
import InvitationEmail from '@/emails/invitation'
import PaymentReceiptEmail from '@/emails/payment-receipt'
import { createElement } from 'react'

export async function sendWelcomeEmail(to: string, userName: string) {
  return sendEmail({
    to,
    subject: 'Welcome to LearnSaaS!',
    react: createElement(WelcomeEmail, { userName }),
  })
}

export async function sendInvitationEmail(
  to: string,
  inviterName: string,
  organizationName: string,
  token: string,
  role: string
) {
  const inviteUrl = `${process.env.NEXT_PUBLIC_APP_URL}/invite/${token}`

  return sendEmail({
    to,
    subject: `${inviterName} invited you to join ${organizationName}`,
    react: createElement(InvitationEmail, {
      inviterName,
      organizationName,
      inviteUrl,
      role,
    }),
  })
}

export async function sendPaymentReceiptEmail(
  to: string,
  organizationName: string,
  planName: string,
  amount: string,
  date: string
) {
  return sendEmail({
    to,
    subject: `Payment receipt for ${organizationName}`,
    react: createElement(PaymentReceiptEmail, {
      organizationName,
      planName,
      amount,
      date,
    }),
  })
}
