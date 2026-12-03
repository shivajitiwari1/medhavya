import nodemailer, { type Transporter } from 'nodemailer'

interface MailConfig {
  host: string
  port: number
  secure: boolean
  auth: { user: string; pass: string }
  from: string
}

let cached:
  | {
      transporter: Transporter
      from: string
    }
  | undefined

/**
 * Resolve SMTP settings.
 *
 * Preferred (production): Hostinger mailbox
 *   SMTP_HOST=smtp.hostinger.com
 *   SMTP_PORT=465
 *   SMTP_SECURE=true
 *   SMTP_USER=shivajitiwari@medhavya.com
 *   SMTP_PASS=<mailbox password>
 *
 * Fallback (local development only): Gmail app password.
 */
export function getMailConfig(): MailConfig | null {
  const hostingerPass =
    process.env.SMTP_PASS ?? process.env.HOSTINGER_EMAIL_PASSWORD ?? ''
  const hostingerUser =
    process.env.SMTP_USER ?? 'shivajitiwari@medhavya.com'

  if (hostingerPass) {
    const port = Number(process.env.SMTP_PORT ?? 465)
    const secure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === 'true'
        : port === 465

    return {
      host: process.env.SMTP_HOST ?? 'smtp.hostinger.com',
      port,
      secure,
      auth: { user: hostingerUser, pass: hostingerPass },
      from: process.env.SMTP_FROM ?? hostingerUser,
    }
  }

  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    return {
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
      from: process.env.GMAIL_USER,
    }
  }

  return null
}

export function isMailConfigured(): boolean {
  return process.env.MAIL_MODE === 'mock' || getMailConfig() !== null
}

/**
 * Create (and reuse) the SMTP transport. No `verify()` call is made per
 * request — the first message validates the connection.
 */
export function getTransporter(): { transporter: Transporter; from: string } {
  if (process.env.MAIL_MODE === 'mock') {
    cached ??= {
      transporter: nodemailer.createTransport({ jsonTransport: true, disableFileAccess: true, disableUrlAccess: true }),
      from: 'test@example.invalid',
    }
    return cached
  }
  const config = getMailConfig()
  if (!config) {
    throw new Error('Email service is not configured')
  }

  if (!cached) {
    cached = {
      transporter: nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        requireTLS: !config.secure,
        auth: config.auth,
        connectionTimeout: 12_000,
        greetingTimeout: 12_000,
        socketTimeout: 25_000,
        tls: { rejectUnauthorized: true },
        disableFileAccess: true,
        disableUrlAccess: true,
      }),
      from: config.from,
    }
  }

  return cached
}

export function mailFromHeader(user: string): string {
  return `"MEDHAVYA DIGITAL SOLUTIONS LLP" <${user}>`
}
