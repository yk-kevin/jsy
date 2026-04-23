type MailAddress = {
  email: string
  name?: string
}

type MailDeliveryMode = 'log' | 'disabled'

type MailMessage = {
  to: MailAddress | MailAddress[]
  subject: string
  text: string
  html?: string
  replyTo?: MailAddress
}

export type MailSendResult = {
  provider: MailDeliveryMode
  delivered: boolean
}

const DEFAULT_FROM_NAME = 'Gift Box Service'
const DEFAULT_FROM_ADDRESS = 'noreply@example.com'

function getMailDeliveryMode(): MailDeliveryMode {
  const mode = process.env.MAIL_DELIVERY_MODE?.trim().toLowerCase()

  if (mode === 'log' || mode === 'disabled') {
    return mode
  }

  return process.env.NODE_ENV === 'production' ? 'disabled' : 'log'
}

function getFromAddress(): MailAddress {
  return {
    email: process.env.MAIL_FROM_ADDRESS?.trim() || DEFAULT_FROM_ADDRESS,
    name: process.env.MAIL_FROM_NAME?.trim() || DEFAULT_FROM_NAME,
  }
}

function normalizeAddresses(value: MailAddress | MailAddress[]) {
  return Array.isArray(value) ? value : [value]
}

export function shouldExposeMailDebugInfo(result: MailSendResult) {
  return result.provider === 'log' && process.env.NODE_ENV !== 'production'
}

async function sendByLog(message: MailMessage): Promise<MailSendResult> {
  const payload = {
    type: 'mail_log',
    provider: 'log',
    from: getFromAddress(),
    to: normalizeAddresses(message.to),
    replyTo: message.replyTo ?? null,
    subject: message.subject,
    text: message.text,
    html: message.html ?? null,
  }

  console.info(JSON.stringify(payload, null, 2))

  return {
    provider: 'log',
    delivered: true,
  }
}

export async function sendMail(message: MailMessage): Promise<MailSendResult> {
  const mode = getMailDeliveryMode()

  if (mode === 'disabled') {
    return {
      provider: 'disabled',
      delivered: false,
    }
  }

  return sendByLog(message)
}
