export const SCRIPT_ROLES = [
  'salary',
  'raise',
  'bill',
  'rent',
  'car',
  'freelance',
] as const

export type ScriptRole = (typeof SCRIPT_ROLES)[number]

export type ScriptChannel = 'email' | 'spoken'

export interface ScriptInput {
  role: ScriptRole
  topic: string
  yourName: string
  theirName: string
  currentOffer: string
  target: string
  market: string
  alternative: string
  trade: string
  channel: ScriptChannel
}

export interface ScriptField {
  id: ScriptRole
  label: string
  topic: string
  offer: string
  target: string
  market: string
  alternative: string
  trade: string
}

export const SCRIPT_FIELDS: ScriptField[] = [
  {
    id: 'salary',
    label: 'A job offer',
    topic: 'Junior analyst offer',
    offer: '$68,000',
    target: '$76,000',
    market: 'Listings in this city run about $74k to $80k',
    alternative: 'Another process is still open',
    trade: 'I can start on the date you prefer',
  },
  {
    id: 'raise',
    label: 'A raise',
    topic: 'My compensation this cycle',
    offer: '3%, to $62,800',
    target: '$69,800',
    market: 'Similar roles are posting near $70,000',
    alternative: 'I will keep doing the job while I look',
    trade: 'I can own the migration through June',
  },
  {
    id: 'bill',
    label: 'A phone or internet bill',
    topic: 'My Harbor Fiber plan',
    offer: '$89 a month',
    target: '$55 a month',
    market: 'A current quote for the same speed is $55',
    alternative: 'I am ready to switch',
    trade: 'I can turn on autopay for a year',
  },
  {
    id: 'rent',
    label: 'A rent renewal',
    topic: 'The renewal on unit 4B',
    offer: '$1,650',
    target: '$1,500',
    market: 'A similar unit I toured is $1,500',
    alternative: 'I can give notice and move',
    trade: 'I can sign for 14 months',
  },
  {
    id: 'car',
    label: 'A used car',
    topic: 'The 2019 Camry, stock 418',
    offer: '$18,400 out the door with packages',
    target: '$14,500 out the door, car only',
    market: 'I am comparing cars priced without add-on packages',
    alternative: 'I will buy elsewhere if the menu stays on',
    trade: 'I can decide today and pay through my own bank',
  },
  {
    id: 'freelance',
    label: 'A freelance rate',
    topic: 'The marketing site',
    offer: '$35 an hour',
    target: '$80 an hour',
    market: 'My rate for this scope is $85',
    alternative: 'I can book the week with another client',
    trade: 'I can start Monday if the scope stays on the listed pages',
  },
]

const FOOTER = 'Draft to edit in your own words. Educational practice, not financial or legal advice.'

function clean(value: string, max = 280): string {
  return value.replace(/\s+/g, ' ').trim().slice(0, max)
}

function isRole(value: string): value is ScriptRole {
  return (SCRIPT_ROLES as readonly string[]).includes(value)
}

export function buildScript(raw: ScriptInput): string {
  const role = isRole(raw.role) ? raw.role : 'salary'
  const channel: ScriptChannel = raw.channel === 'spoken' ? 'spoken' : 'email'
  const topic = clean(raw.topic) || 'this'
  const yourName = clean(raw.yourName, 80)
  const theirName = clean(raw.theirName, 80)
  const current = clean(raw.currentOffer)
  const target = clean(raw.target)
  const market = clean(raw.market)
  const alternative = clean(raw.alternative)
  const trade = clean(raw.trade)

  const greeting = theirName ? `Hi ${theirName},` : 'Hello,'
  const signoff = yourName ? `Thank you,\n${yourName}` : 'Thank you.'
  const numberLine = target
    ? `I am asking for ${target}.`
    : 'I would like to land on a number I can point to, not just accept the first figure.'
  const marketLine = market ? `The fact I can point to: ${market}.` : ''
  const tradeLine = trade ? `What I can offer in return: ${trade}.` : ''
  const altLine = alternative
    ? `So you can plan, my alternative is this: ${alternative}. I would rather close the gap with you.`
    : ''

  const openers: Record<ScriptRole, string> = {
    salary: current
      ? `Thank you for the offer at ${current}. I want the role, and I want the number to be one I can sign with a clear head.`
      : 'Thank you for the offer. I want the role, and I want the number to be one I can sign with a clear head.',
    raise: current
      ? `Thank you for naming ${current}. I want to stay, and I want this cycle to match the work rather than the default form.`
      : 'Thank you for opening the compensation conversation. I want to stay, and I want the number to match the work.',
    bill: current
      ? `I want to keep the service, and I am calling about the bill at ${current}.`
      : 'I want to keep the service, and I am calling about the new bill.',
    rent: current
      ? `I want to renew, and I am writing about the notice at ${current}.`
      : 'I want to renew, and I am writing about the renewal notice.',
    car: current
      ? `I want the car, and I am looking at the out-the-door figure of ${current}. I am not asking to buy the menu of add-ons.`
      : 'I want the car. I am asking for an out-the-door price on the car alone, without add-on packages.',
    freelance: current
      ? `Thanks for the note at ${current}. I want the work, and I want the rate and the scope in the same sentence.`
      : 'Thanks for thinking of me. I want the work, and I want the rate and the scope in the same sentence.',
  }

  const subjects: Record<ScriptRole, string> = {
    salary: topic,
    raise: topic,
    bill: topic,
    rent: topic,
    car: topic,
    freelance: topic,
  }

  const spokenLead: Record<ScriptRole, string> = {
    salary: 'Thanks for making the offer.',
    raise: 'Thanks for making time for the review.',
    bill: 'Thanks for pulling up the account.',
    rent: 'Thanks for meeting about the renewal.',
    car: 'Thanks for sitting down. I want to talk about the car, not the packages.',
    freelance: 'Thanks for the quick call. I want to price the pages in the brief.',
  }

  const body = [greeting, '', openers[role], marketLine, numberLine, tradeLine, altLine, '', signoff]
    .filter((line, index, all) => line !== '' || (index > 0 && all[index - 1] !== ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')

  if (channel === 'spoken') {
    const spoken = [
      spokenLead[role],
      openers[role],
      marketLine,
      numberLine,
      tradeLine,
      altLine,
      'What would make that possible?',
    ]
      .filter(Boolean)
      .join('\n\n')
    return `${spoken}\n\n${FOOTER}`
  }

  return `Subject: ${subjects[role]}\n\n${body}\n\n${FOOTER}`
}
