export function formatMoney(n: number): string {
  const rounded = Math.round(n)
  const sign = rounded < 0 ? '-' : ''
  const digits = Math.abs(rounded).toString()
  const withCommas = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${sign}$${withCommas}`
}

export function transcriptScript(lines: string[]): string {
  return lines
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n\n')
}

export function todayISO(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function previousDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() - 1)
  return date.toISOString().slice(0, 10)
}

export function formatNegotiationReport(
  title: string,
  outcomeLine: string,
  score: number,
  transcript: { speaker: string; text: string }[],
): string {
  const lines = [
    'Negotiation Gym — Debrief & Script Export',
    'Scenario: ' + title,
    'Outcome: ' + outcomeLine,
    'Score: ' + score + '/100',
    '',
    'Transcript:',
    ...transcript.map((l, i) => (i + 1) + '. [' + l.speaker + '] ' + l.text),
  ]
  return lines.join('\n')
}
