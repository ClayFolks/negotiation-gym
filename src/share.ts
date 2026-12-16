export interface ShareCaption {
  eyebrow: string
  title: string
  grade: string
  moneyLine: string
  ending: string
  footer: string
}

export function shareCaption(input: {
  scenarioTitle: string
  grade: string
  moneyLine: string
  endingTitle: string
}): ShareCaption {
  return {
    eyebrow: 'Negotiation Gym',
    title: input.scenarioTitle,
    grade: input.grade,
    moneyLine: input.moneyLine,
    ending: input.endingTitle,
    footer: 'Practice on your device. Educational, not advice.',
  }
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lineHeight: number) {
  const words = text.split(' ')
  let line = ''
  let cursor = y
  for (const word of words) {
    const attempt = line ? `${line} ${word}` : word
    if (ctx.measureText(attempt).width > max && line) {
      ctx.fillText(line, x, cursor)
      line = word
      cursor += lineHeight
    } else {
      line = attempt
    }
  }
  if (line) ctx.fillText(line, x, cursor)
  return cursor
}

export function paintShareCard(ctx: CanvasRenderingContext2D, caption: ShareCaption) {
  const width = ctx.canvas.width
  const height = ctx.canvas.height
  ctx.fillStyle = '#143f34'
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = '#f3eee4'
  ctx.fillRect(Math.round(width * 0.34), 0, width, height)

  ctx.fillStyle = '#e7c56a'
  ctx.font = '600 22px Outfit, sans-serif'
  ctx.fillText('ROUND GRADE', 56, 150)
  ctx.fillStyle = '#f6f1e7'
  ctx.font = '700 220px Fraunces, Georgia, serif'
  ctx.fillText(caption.grade, 48, 390)
  ctx.fillStyle = '#c9e7d8'
  ctx.font = '500 24px Outfit, sans-serif'
  ctx.fillText(caption.ending, 56, 470)

  const left = Math.round(width * 0.34) + 56
  ctx.fillStyle = '#5c5348'
  ctx.font = '600 22px Outfit, sans-serif'
  ctx.fillText(caption.eyebrow.toUpperCase(), left, 150)
  ctx.fillStyle = '#1c1915'
  ctx.font = '700 64px Fraunces, Georgia, serif'
  const titleBottom = wrap(ctx, caption.title, left, 240, width - left - 64, 72)
  ctx.font = '500 32px Outfit, sans-serif'
  ctx.fillStyle = '#0f6a4f'
  wrap(ctx, caption.moneyLine, left, titleBottom + 64, width - left - 64, 40)
  ctx.fillStyle = '#5c5348'
  ctx.font = '500 22px Outfit, sans-serif'
  ctx.fillText(caption.footer, left, height - 72)
}

export function downloadShareCard(caption: ShareCaption) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 630
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  paintShareCard(ctx, caption)
  canvas.toBlob((blob) => {
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'negotiation-gym-result.png'
    link.click()
    URL.revokeObjectURL(url)
  })
}
