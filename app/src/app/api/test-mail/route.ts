/**
 * Verstuurt een testmail met de huidige mailinstellingen (zie `lib/send-mail.ts`)
 * naar het admin-adres. Aangeroepen door de knop "Testmail" onder Tools in de
 * studio (`x-scraper-secret`).
 *
 * Gaat bewust altijd naar het ingestelde admin-adres en nooit naar een adres
 * uit het verzoek: de studiosleutel staat in een publieke bundle, en anders
 * kon iedereen via deze route mail naar willekeurige adressen sturen.
 *
 * Elke poging komt als `cronLog` (taak `test-mail`) in het Logs-paneel, met
 * methode, server, afzender, ontvanger en het antwoord of de fout.
 */
import { NextResponse } from 'next/server';
import { client } from '@/sanity/client';
import { FORM_SETTINGS_QUERY } from '@/sanity/queries';
import { imageSrc } from '@/sanity/image';
import { renderFormMail } from '@/lib/form-mail';
import { resolveMailSettings } from '@/lib/send-mail';
import { recordCronRun } from '@/lib/cron-log';
import { authSource, corsHeaders } from '@/lib/route-auth';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const cors = corsHeaders(request);
  const trigger = authSource(request);
  if (!trigger) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: cors });
  }

  const startedAt = new Date();
  const settings = await client.fetch(FORM_SETTINGS_QUERY, {}, { cache: 'no-store' });
  const { mailer, adminEmail, fromEmail, fromName } = resolveMailSettings(settings);

  const rows = [
    { label: 'Methode', value: mailer?.method ?? 'geen (niets ingesteld)' },
    { label: 'Server', value: mailer?.server ?? '—' },
    { label: 'Afzender', value: `${fromName} <${fromEmail ?? '—'}>` },
    { label: 'Ontvanger', value: adminEmail ?? '—' },
  ];
  const details = rows.map(({ label, value }) => `${label}: ${value}`);

  let error: string | undefined;
  let response: string | undefined;

  if (!mailer || !adminEmail || !fromEmail) {
    error =
      'Mail is niet ingesteld: ' +
      [
        !mailer && 'geen SMTP-host en geen Mailjet-sleutels',
        !adminEmail && 'geen admin-adres',
        !fromEmail && 'geen afzender',
      ]
        .filter(Boolean)
        .join(', ');
  } else {
    const subject = 'Testmail van de website';
    const mail = renderFormMail({
      title: subject,
      intro: 'Deze testmail is verstuurd vanuit de studio om de mailinstellingen te controleren.',
      answers: rows,
      branding: {
        logoUrl: imageSrc(settings?.mailLogo, 300),
        logoAlt: fromName,
        primaryColor: settings?.primaryColor,
        textColor: settings?.textColor,
        footer: `Testmail verstuurd op ${startedAt.toLocaleString('nl-NL', { timeZone: 'Europe/Amsterdam' })}.`,
      },
    });
    try {
      response = await mailer.send({
        fromEmail,
        fromName,
        to: [adminEmail],
        subject,
        ...mail,
        attachments: [],
      });
    } catch (caught) {
      error = caught instanceof Error ? caught.message : String(caught);
    }
  }

  const ok = !error;
  const message = ok
    ? `Testmail verstuurd via ${mailer!.method} naar ${adminEmail}`
    : `Testmail mislukt${mailer ? ` via ${mailer.method}` : ''}`;
  const warnings = response ? [...details, `Antwoord server: ${response}`] : details;

  console[ok ? 'log' : 'error'](`[test-mail] ${message}\n  ${warnings.join('\n  ')}${error ? `\n  Fout: ${error}` : ''}`);

  await recordCronRun({
    task: 'test-mail',
    trigger,
    ok,
    dryRun: false,
    startedAt: startedAt.toISOString(),
    durationMs: Date.now() - startedAt.getTime(),
    message,
    warnings,
    error,
  });

  return NextResponse.json(
    { ok, message, details: warnings, error },
    { status: ok ? 200 : 502, headers: cors },
  );
}

export async function OPTIONS(request: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request) });
}
