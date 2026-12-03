/**
 * Kiest hoe de formuliermail verstuurd wordt en verstuurt hem: via een
 * SMTP-server zodra er een host is (env of Studio), anders via Mailjet's
 * HTTP API. Gedeeld door `/api/submit-form` en `/api/test-mail`.
 *
 * Env gaat per veld voor op de Studio: een dataset is leesbaar voor iedereen
 * die het project-id kent, dus inloggegevens horen in de omgeving.
 */
import nodemailer from 'nodemailer';
import type { FORM_SETTINGS_QUERY_RESULT } from '@/sanity/sanity.types';

export type MailMessage = {
  fromEmail: string;
  fromName: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  attachments: { filename: string; content: Buffer }[];
};

export type Mailer = {
  method: 'smtp' | 'mailjet';
  /** Leesbare omschrijving van de server, zonder wachtwoord — voor logs. */
  server: string;
  /** Verstuurt; geeft het antwoord van de server terug (SMTP-regel of Mailjet-id). */
  send: (message: MailMessage) => Promise<string>;
};

/**
 * Port 465 means implicit TLS; other ports upgrade with STARTTLS when the
 * server offers it. Auth is optional (a local relay).
 */
async function sendViaSmtp(
  { host, port, user, pass }: { host: string; port: number; user?: string; pass?: string },
  message: MailMessage,
) {
  const info = await nodemailer
    .createTransport({
      host,
      port,
      secure: port === 465,
      // nodemailer waits 2 minutes by default; a blocked port should fail fast
      // so the visitor (and the Testmail button) gets an answer.
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      ...(user ? { auth: { user, pass } } : {}),
    })
    .sendMail({
      from: { name: message.fromName, address: message.fromEmail },
      to: message.to,
      replyTo: message.replyTo,
      subject: message.subject,
      html: message.html,
      text: message.text,
      attachments: message.attachments,
    });
  return info.response;
}

/** Sends via Mailjet's HTTP API (v3.1). Throws on a non-2xx response. */
async function sendViaMailjet(
  { apiKey, apiSecret }: { apiKey: string; apiSecret: string },
  message: MailMessage,
) {
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

  const response = await fetch('https://api.mailjet.com/v3.1/send', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      Messages: [
        {
          From: { Email: message.fromEmail, Name: message.fromName },
          To: message.to.map((email) => ({ Email: email })),
          ...(message.replyTo ? { ReplyTo: { Email: message.replyTo } } : {}),
          Subject: message.subject,
          HTMLPart: message.html,
          TextPart: message.text,
          Attachments: message.attachments.map((attachment) => ({
            ContentType: 'application/octet-stream',
            Filename: attachment.filename,
            Base64Content: attachment.content.toString('base64'),
          })),
        },
      ],
    }),
  });

  const body = await response.text().catch(() => '');
  if (!response.ok) {
    throw new Error(`Mailjet responded ${response.status}: ${body}`);
  }
  return `HTTP ${response.status} ${body}`.slice(0, 500);
}

/** Mail settings from env + Studio, with `mailer` null when neither provider is configured. */
export function resolveMailSettings(settings: FORM_SETTINGS_QUERY_RESULT) {
  const env = process.env;
  const adminEmail = env.CONTACT_ADMIN_EMAIL || settings?.adminEmail || undefined;
  // Mailjet only accepts a sender it has validated (most SMTP servers likewise
  // only the account's own address); fall back to the recipient, the one
  // address we know belongs to this account.
  const fromEmail =
    env.SMTP_FROM_EMAIL || env.MAILJET_FROM_EMAIL || settings?.fromEmail || adminEmail;
  const fromName = settings?.fromName || 'Hart & Huis website';

  let mailer: Mailer | null = null;

  const smtpHost = env.SMTP_HOST || settings?.smtpHost;
  const mailjetApiKey = env.MAILJET_API_KEY || settings?.mailjetApiKey;
  const mailjetApiSecret = env.MAILJET_API_SECRET || settings?.mailjetApiSecret;

  if (smtpHost) {
    const smtp = {
      host: smtpHost,
      port: Number(env.SMTP_PORT) || settings?.smtpPort || 587,
      user: env.SMTP_USER || settings?.smtpUser || undefined,
      pass: env.SMTP_PASSWORD || settings?.smtpPassword || undefined,
    };
    mailer = {
      method: 'smtp',
      server:
        `${smtp.host}:${smtp.port} (${smtp.port === 465 ? 'TLS' : 'STARTTLS'}), ` +
        `${smtp.user ? `gebruiker ${smtp.user}` : 'zonder inloggen'}, ` +
        `host uit ${env.SMTP_HOST ? 'env' : 'Studio'}`,
      send: (message) => sendViaSmtp(smtp, message),
    };
  } else if (mailjetApiKey && mailjetApiSecret) {
    mailer = {
      method: 'mailjet',
      server: `api.mailjet.com (v3.1), sleutel uit ${env.MAILJET_API_KEY ? 'env' : 'Studio'}`,
      send: (message) =>
        sendViaMailjet({ apiKey: mailjetApiKey, apiSecret: mailjetApiSecret }, message),
    };
  }

  return { mailer, adminEmail, fromEmail, fromName };
}
