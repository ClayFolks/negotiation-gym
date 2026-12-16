import { formatMoney } from '../format'
import type { ScenarioPack } from './build'

const rate = 35
const hours = 200

export const freelancePack: ScenarioPack = {
  id: 'freelance',
  title: 'The rate conversation',
  kicker: 'Freelance',
  blurb: 'Fieldnote wants a six-week site, about 200 hours, at $35 an hour. Your rate for this work is $85.',
  stake: 'Up to $45 an hour',
  minutes: 6,
  counterpart: { name: 'Lena Cho', role: 'Operations lead, Fieldnote' },
  setting:
    'Lena has ten minutes and a budget slide. The brief is a marketing site, pages already listed. You can start Monday or you can pass. The people and prices in this room are fictional.',
  want: 'Hold a rate near $80 for the pages in the brief, without giving away extra work.',
  opening: rate,
  direction: 'higher',
  table: { fold: 0, low: 15, mid: 30, high: 45 },
  openingLabel: '$35 an hour',
  wonNoun: 'across this 200-hour project',
  finish: (gain) => `${formatMoney(rate + gain)} an hour`,
  won: (gain) => gain * hours,
  lines: {
    open: 'We can do $35 an hour, net 30, for the marketing site. It is about six weeks, roughly 200 hours. That is the budget I was approved for.',
    band: 'Eighty-five is a studio rate. I was hoping you would be excited to get in with us at $50.',
    grid: 'Finance set $35 for contractors this quarter. I am not supposed to freelance outside the band.',
    pause: 'Send me a note tomorrow. I have a standup in four minutes, but I do want this to work.',
    data: 'If the scope stays on the pages we listed, I can ask for $65 an hour.',
    fills: 'If I get $65 approved, are you in? I need to know before I spend the favor.',
    flinch: 'I can probably do $50 if we start Monday. That is me stretching.',
    room: 'The band is $35. I can flex if you will also write the launch emails inside the same hours.',
    exception: 'The band is for generalists. For someone who can ship the whole site, I have paid $65.',
    bundle: 'If $35 is the ceiling, do we cut pages, stretch the calendar, or drop the emails?',
    pressure: 'Should I tell the team you are passing?',
    peak: 'I can do $80 an hour, net 15, for the pages in the brief and nothing extra. I need a yes this week.',
  },
  endings: {
    best: {
      title: 'Rate held',
      line: 'Then it is $80 an hour, net 15, pages in the brief only. I will send the agreement today.',
      lesson: 'You priced the scope you were given, refused free extras, and made the payment terms part of the yes.',
    },
    solid: {
      title: 'A workable rate',
      line: 'I will send $65 an hour for the listed pages. If you want the emails, we will estimate them apart.',
      lesson: 'You got out of the contractor band. The last step to your rate was still a scope trade.',
    },
    thin: {
      title: 'Excited discount',
      line: 'Great. $50 an hour, and we will figure the extras out as we go. Welcome aboard.',
      lesson: '"Figure it out as we go" is unpaid scope. A discount for excitement is still a discount.',
    },
    fold: {
      title: 'Band accepted',
      line: 'Perfect. $35 an hour, net 30. I will send the contractor form.',
      lesson: 'Their approved budget is an opening, not your rate. A fast yes trains the next client to offer the same.',
    },
    walk: {
      title: 'You passed',
      line: 'I am sorry we could not meet. If the budget changes, send me the brief and I will quote it again.',
      lesson: 'Passing is clean when the rate cannot reach your work. Leave the door open without doing the project for free.',
    },
    blow: {
      title: 'Misaligned',
      line: 'I think we are misaligned. Let us not work together. I have to jump.',
      lesson: 'Calling the budget insulting ends the call. You can decline $35 and still be someone they call at $80.',
    },
  },
  choices: {
    'open-anchor': {
      text: 'I want the project. My rate for a site like this is $85 an hour, for the pages in the brief.',
      coach: 'You anchored at your rate and named the scope in the same breath. The budget slide is not your price list.',
    },
    'open-ask': {
      text: 'How did finance land on $35 for this scope?',
      coach: 'How asks what the band is for. Why asks her to defend a number a slide already defended.',
    },
    'open-time': {
      text: 'I do not want to price this in four minutes. I will send a note tomorrow with a rate for the listed pages.',
      coach: 'A dated pause beats inventing a discount because she has a standup.',
    },
    'open-yes': {
      text: 'I am excited. $35 works.',
      coach: 'Excitement is not a rate. You just set the price of the next referral too.',
    },
    'band-market': {
      text: 'Fifty is still a discount. For the pages in the brief, the rate I can do is $65, and I can ask you to take $80 up.',
      coach: 'You gave her a figure she can carry to finance, tied to a scope, not to how fun the brand is.',
    },
    'band-silence': {
      text: 'Let the $50 offer sit. Do not fill it.',
      coach: 'Fifty was a hope, not an approval. Silence keeps you from negotiating against yourself.',
    },
    'band-flinch': {
      text: '$50 would be a hard yes. That is not the rate for shipping the whole site.',
      coach: 'A calm flinch says the stretch number does not finish it. Then wait.',
    },
    'band-take': {
      text: 'If you can do $50, I am in.',
      coach: 'You closed on the first number she hoped you would be excited about.',
    },
    'grid-label': {
      text: 'It sounds like the contractor band is the constraint, not the value of shipping the site.',
      coach: 'You labeled the band without calling her cheap. The exception usually lives next to that sentence.',
    },
    'grid-mirror': {
      text: 'Outside the band.',
      coach: 'Mirroring the policy asks who has already been paid outside it.',
    },
    'grid-yes': {
      text: 'Then I will take the $35 band.',
      coach: 'A quarterly band is a memo. You treated it as your rate card.',
    },
    'pause-market': {
      text: 'My note: for the listed pages, $65 is the rate I can start from, and $80 is the rate that matches the work.',
      coach: 'You used the night. A note that only says you are excited is the same $35.',
    },
    'pause-bundle': {
      text: 'If the rate stays at $35, the launch emails and extra rounds are a separate estimate, not included hours.',
      coach: 'When the rate sticks, bundle by protecting scope. Free extras are a second discount.',
    },
    'pause-yes': {
      text: 'I wrote it up. I can do $35.',
      coach: 'You spent the night and came back to their budget.',
    },
    'data-trade': {
      text: 'I will keep the scope to the listed pages and start Monday if the rate is $80, net 15.',
      coach: 'You traded a start date and a tight scope for the rate. Do not throw in emails as a thank-you.',
    },
    'data-split': {
      text: 'Let us split $35 and $85 and call it $50.',
      coach: 'Halfway between their budget and your rate mostly rewards their budget.',
    },
    'data-yes': {
      text: '$65 for the listed pages works. Send that.',
      coach: 'You locked a real rate and a real scope. The step to $80 was still a trade, not a mood.',
    },
    'fills-hold': {
      text: '$65 is movement. I can spend the favor with you at $80, listed pages only, net 15.',
      coach: 'You did not grab the improved rate. You priced the scope and the payment terms.',
    },
    'fills-yes': {
      text: 'Yes. Get $65 approved and I am in.',
      coach: 'Closing is good. You closed before the scope and the net terms were in the sentence.',
    },
    'fills-batna': {
      text: 'I want this brand. I also have the week open for a client at my rate, so $65 is not a yes by itself.',
      coach: 'Name other work only if it is real. A fictional client collapses if she asks when you would start.',
    },
    'flinch-push': {
      text: 'Thank you for moving to $50. For the listed pages, the rate I will start Monday at is $80.',
      coach: 'You separated thanks from agreement, then put your rate back on a specific scope.',
    },
    'flinch-yes': {
      text: '$50 and a Monday start. I am in.',
      coach: 'You took the stretch number and left the extras for later. Later is how unpaid scope arrives.',
    },
    'flinch-insult': {
      text: '$50 is insulting for a full site.',
      coach: 'An insult ends a ten-minute call. Decline the rate and keep the relationship for a real budget.',
    },
    'room-trade': {
      text: 'I will not add the emails to the same hours. I will start Monday at $80 for the pages in the brief.',
      coach: 'You refused free scope and priced the work she actually listed. Do not pay for the flex with unpaid emails.',
    },
    'room-bundle': {
      text: 'At $65 I will include one defined round of launch emails. At $35 the emails are a separate estimate.',
      coach: 'You named the extra instead of throwing it in. A bundle is specific on both the rate and the work.',
    },
    'room-yes': {
      text: 'I will match the $35 band and we can see about the emails later.',
      coach: 'Later is not a term. You gave her the band and the ambiguity.',
    },
    'exception-ask': {
      text: 'What would it take to do $80 for someone who can ship the whole site, the way you have done $65?',
      coach: 'What asks her to design the exception. You used her own precedent.',
    },
    'exception-yes': {
      text: 'Then $65 for the whole site, listed pages. I will say yes to that.',
      coach: 'You took the exception and named the scope. Asking what $80 costs was still open.',
    },
    'exception-batna': {
      text: '$65 is closer to a real rate. I can also book the week at $85 elsewhere, so $80 is the easy yes here.',
      coach: 'Use other work you actually have. Do not invent a retainer to sound busy.',
    },
    'bundle-mid': {
      text: '$65 an hour, listed pages, one email round, net 15. If that is the agreement, I can start Monday.',
      coach: 'Rate, scope, and payment terms in one sentence. That is a bundle a founder can approve.',
    },
    'bundle-high': {
      text: 'The package is $80 an hour, pages in the brief only, net 15, start Monday. I can agree to that today.',
      coach: 'You anchored the package at your rate and gave her a start date, not free hours.',
    },
    'bundle-yes': {
      text: 'Let us not complicate the scope. I will do $35.',
      coach: 'Dropping the scope protection means the emails arrive anyway, at the low rate.',
    },
    'pressure-return': {
      text: 'Tell them I am in at $80, listed pages, net 15. At $35 I am passing.',
      coach: 'You answered "are you passing?" with a rate you mean. Passing is the alternative, not a performance.',
    },
    'pressure-walk': {
      text: 'Tell them I am passing at $35. If the budget changes, I would like to do the work at my rate.',
      coach: 'Passing is clean when you would not do the hours. Leave the brief in her hands without doing a free sample.',
    },
    'pressure-yes': {
      text: 'Do not tell them I passed. I will take $35.',
      coach: 'You raised walking and then took the band. The next rate conversation starts at $35.',
    },
    'peak-sign': {
      text: 'Send the agreement at $80, net 15, pages in the brief only. I will start when it is signed.',
      coach: 'You restated rate, terms, and scope, and you kept the start behind a signature.',
    },
    'peak-ease': {
      text: 'Could we do $65 so finance does not have to revisit it?',
      coach: 'You had $80 and gave $15 an hour back to feel easy. On 200 hours that is $3,000.',
    },
  },
}
