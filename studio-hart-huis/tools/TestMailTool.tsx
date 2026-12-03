import {useCallback, useState} from 'react'
import {styles} from './panelStyles'

/**
 * Knop in de studio die `/api/test-mail` op de site aanroept: verstuurt een
 * testmail met de huidige mailinstellingen naar het admin-adres en laat zien
 * welke methode (SMTP of Mailjet) en welke server er gebruikt is. Elke poging
 * komt ook in het Logs-paneel.
 *
 * Geen eigen env-variabele: de route staat op dezelfde site als de import, dus
 * het adres wordt afgeleid van SANITY_STUDIO_REALWORKS_URL (of _SCRAPER_URL).
 * De sleutel is dezelfde SANITY_STUDIO_SCRAPER_SECRET als de andere knoppen.
 */
const SITE_URL = process.env.SANITY_STUDIO_REALWORKS_URL || process.env.SANITY_STUDIO_SCRAPER_URL
const SECRET = process.env.SANITY_STUDIO_SCRAPER_SECRET

type Result = {ok?: boolean; message?: string; details?: string[]; error?: string}

function describe(result: Result): string {
  const lines = [result.message ?? (result.ok ? 'Verstuurd.' : 'Mislukt.')]
  if (result.details?.length) lines.push('', ...result.details)
  if (result.error) lines.push('', `Fout: ${result.error}`)
  return lines.join('\n')
}

export function TestMail() {
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  const send = useCallback(async () => {
    setBusy(true)
    setResult(null)
    try {
      const response = await fetch(new URL('/api/test-mail', SITE_URL), {
        method: 'POST',
        headers: {'x-scraper-secret': SECRET ?? ''},
      })
      const body = (await response.json().catch(() => ({}))) as Result
      setResult(body.message || body.error ? body : {error: `HTTP ${response.status}`})
    } catch (error) {
      setResult({error: error instanceof Error ? error.message : String(error)})
    } finally {
      setBusy(false)
    }
  }, [])

  if (!SITE_URL || !SECRET) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.notice}>
          Nog niet ingesteld. Zet <code>SANITY_STUDIO_REALWORKS_URL</code> en{' '}
          <code>SANITY_STUDIO_SCRAPER_SECRET</code> in <code>studio-hart-huis/.env</code> en start de
          studio opnieuw.
        </div>
      </div>
    )
  }

  return (
    <div style={styles.wrapper}>
      <p style={styles.intro}>
        Verstuurt een testmail naar het admin-adres uit Form settings, met dezelfde instellingen als
        de formulieren. Daarna zie je hier (en onder Logs) of het gelukt is, via welke methode en
        welke server.
      </p>

      <div style={styles.row}>
        <button type="button" style={styles.button} onClick={send} disabled={busy}>
          {busy ? 'Bezig…' : 'Testmail versturen'}
        </button>
      </div>

      {result && <pre style={styles.output}>{describe(result)}</pre>}
    </div>
  )
}
