import { NextResponse } from 'next/server';
import { client } from '@/sanity/client';
import { FORM_QUERY, FORM_SETTINGS_QUERY } from '@/sanity/queries';
import { imageSrc } from '@/sanity/image';
import { renderFormMail } from '@/lib/form-mail';
import { resolveMailSettings } from '@/lib/send-mail';

export const runtime = 'nodejs';

/** Bigger uploads are rejected rather than silently dropped from the mail. */
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

/** Google's siteverify. Returns false on any doubt — this gate fails closed. */
async function verifyRecaptcha(token: string, secret: string) {
  try {
    const response = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret, response: token }),
      },
    );
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch (error) {
    console.error('submit-form: reCAPTCHA verification failed', error);
    return false;
  }
}

function fail(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

/** "a@x.nl, b@x.nl" -> ["a@x.nl", "b@x.nl"]. Semicolons count as separators too. */
function splitEmails(value?: string | null) {
  return (value ?? '')
    .split(/[,;]/)
    .map((email) => email.trim())
    .filter(Boolean);
}

export async function POST(request: Request) {
  let body: FormData;
  try {
    body = await request.formData();
  } catch {
    return fail('Onleesbare aanvraag.', 400);
  }

  const formId = String(body.get('formId') ?? '');
  if (!formId) return fail('Geen formulier opgegeven.', 400);

  // The form definition is the allow-list: unknown keys never reach the mail.
  const [form, settings] = await Promise.all([
    client.fetch(FORM_QUERY, { formId }, { cache: 'no-store' }),
    client.fetch(FORM_SETTINGS_QUERY, {}, { cache: 'no-store' }),
  ]);
  if (!form) return fail('Onbekend formulier.', 404);

  // Spam gate before any real work. The secret belongs in the environment: a
  // Sanity dataset is world-readable, so the studio value is only a fallback.
  const recaptchaSecret =
    process.env.RECAPTCHA_SECRET_KEY || settings?.recaptchaSecretKey;
  if (settings?.recaptchaEnabled) {
    if (!recaptchaSecret) {
      console.error('submit-form: reCAPTCHA is enabled but no secret key is set');
      return fail('Het formulier is nog niet volledig ingesteld.', 500);
    }
    const token = String(body.get('recaptchaToken') ?? '');
    if (!token || !(await verifyRecaptcha(token, recaptchaSecret))) {
      return fail('De reCAPTCHA-controle is niet gelukt. Probeer het opnieuw.', 400);
    }
  }

  const answers: { label: string; value: string }[] = [];
  const attachments: { filename: string; content: Buffer }[] = [];
  /** First answer to an e-mail field — the address the copy mail goes to. */
  let submitterEmail = '';

  for (const field of form.fields ?? []) {
    if (!field?.name) continue;

    const values = body.getAll(field.name);
    const label = field.label || field.name;

    if (field.type === 'file') {
      const file = values.find(
        (value): value is File => value instanceof File && value.size > 0,
      );
      if (file) {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          return fail(`Bestand "${file.name}" is groter dan 5 MB.`, 413);
        }
        attachments.push({
          filename: file.name,
          content: Buffer.from(await file.arrayBuffer()),
        });
        answers.push({ label, value: file.name });
      } else if (field.isRequired) {
        return fail(`Veld "${label}" is verplicht.`, 400);
      }
      continue;
    }

    const text = values
      .filter((value): value is string => typeof value === 'string')
      .map((value) => value.trim())
      .filter(Boolean)
      .join(', ');

    if (!text) {
      if (field.isRequired) return fail(`Veld "${label}" is verplicht.`, 400);
      continue;
    }
    if (field.type === 'email' && !submitterEmail) submitterEmail = text;
    answers.push({ label, value: text });
  }

  if (answers.length === 0) return fail('Het formulier was leeg.', 400);

  const { mailer, adminEmail, fromEmail, fromName } = resolveMailSettings(settings);

  // Per-form recipients win over the shared admin address; both are valid.
  const recipients = splitEmails(form.mailRecipients);
  if (recipients.length === 0 && adminEmail) recipients.push(adminEmail);

  if (recipients.length === 0 || !fromEmail || !mailer) {
    console.error('submit-form: missing mail settings (env or formGeneralSettings)');
    return fail(
      'Het formulier is nog niet ingesteld. Bel of mail ons in de tussentijd.',
      500,
    );
  }

  // Logo en kleuren staan in Form settings, zodat het sjabloon zelf generiek is.
  const branding = {
    logoUrl: imageSrc(settings?.mailLogo, 300),
    logoAlt: fromName,
    primaryColor: settings?.primaryColor,
    textColor: settings?.textColor,
    footer: `Verstuurd via het formulier "${form.title ?? 'website'}" op ${fromName}.`,
  };

  const subject =
    form.mailSubject ||
    settings?.confirmationSubject ||
    `Nieuw bericht via ${form.title ?? 'de website'}`;
  const mail = renderFormMail({
    title: subject,
    intro:
      form.mailMessage ||
      settings?.confirmationMessage ||
      'Er is een nieuw bericht binnengekomen via de website.',
    answers,
    branding,
  });
  const replyTo = submitterEmail || answers.find(({ label }) => /mail/i.test(label))?.value;

  try {
    await mailer.send({
      fromEmail: fromEmail!,
      fromName,
      to: recipients,
      replyTo,
      subject,
      html: mail.html,
      text: mail.text,
      attachments,
    });
  } catch (error) {
    console.error(`submit-form: sending via ${mailer.method} failed (${mailer.server})`, error);
    return fail('Versturen is niet gelukt. Probeer het later opnieuw.', 502);
  }

  // The visitor's copy is a courtesy: the submission already succeeded above,
  // so a failure here is logged, not reported back as a failed submission.
  if (form.sendCopyToSubmitter && submitterEmail) {
    try {
      await mailer.send({
        fromEmail: fromEmail!,
        fromName,
        to: [submitterEmail],
        subject: form.copySubject || subject,
        ...renderFormMail({
          title: form.copySubject || subject,
          intro: form.copyMessage || '',
          answers,
          branding,
        }),
        attachments: [],
      });
    } catch (error) {
      console.error('submit-form: copy to submitter failed', error);
    }
  }

  return NextResponse.json({ success: true });
}
