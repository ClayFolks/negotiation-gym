import { formatMoney } from '../format'
import type { ScenarioPack } from './build'

const bill = 89

export const billPack: ScenarioPack = {
  id: 'bill',
  title: 'The retention line',
  kicker: 'Monthly bill',
  blurb: 'Harbor Fiber moved you off the promo. The plan is $89. A competitor price in this room is $55.',
  stake: 'Up to $34 a month',
  minutes: 5,
  counterpart: { name: 'Jordan Hale', role: 'Retention, Harbor Fiber' },
  setting:
    'You are on hold, then Jordan picks up in retention. You have the competitor quote written down. You would switch if you have to, and you would rather not. The people and prices in this room are fictional.',
  want: 'Lower the monthly bill without inventing a price you do not have.',
  opening: bill,
  direction: 'lower',
  table: { fold: 0, low: 10, mid: 22, high: 34 },
  openingLabel: '$89 a month',
  wonNoun: 'over the next year',
  finish: (gain) => `${formatMoney(bill - gain)} a month`,
  won: (gain) => gain * 12,
  lines: {
    open: 'Thanks for holding. The promotional rate ended, so the plan is $89 a month now. That is the standard price.',
    band: 'Fifty-five is a new-customer code. I cannot put that on an existing line. I could do $79 if you switch on paperless billing.',
    grid: 'The system prices loyalty plans automatically. $89 is what it returned.',
    pause: 'I can note the account and you can call back tomorrow. Ask for retention.',
    data: 'I can apply a loyalty credit that brings the bill to $67 a month for twelve months.',
    fills: 'If I set it to $67, can we finish this call?',
    flinch: 'I hear you. The lowest one-click offer I have is $79.',
    room: 'The tool is locked. My supervisor can do more if you keep autopay and a twelve-month term.',
    exception: 'The script says $89. What I can actually attach is a $22 credit, so $67.',
    bundle: 'If the monthly price is the fight, are you asking about fees, a slower speed, or the promo you saw?',
    pressure: 'Are you canceling today if I cannot change this?',
    peak: 'I can match $55 a month for a year if you turn on autopay and stay twelve months. That is the floor.',
  },
  endings: {
    best: {
      title: 'Matched the promo',
      line: 'Done. $55 a month for twelve months, autopay on. I will text the confirmation.',
      lesson: 'You used a real competitor price, stayed willing to leave, and traded a term they actually wanted.',
    },
    solid: {
      title: 'Loyalty credit',
      line: 'I am applying the credit. Your bill will show $67 a month for the next year.',
      lesson: 'You got off the standard price. The floor was still available if you were willing to name the disconnect.',
    },
    thin: {
      title: 'A small credit',
      line: 'Paperless is on. The plan is $79. Is there anything else?',
      lesson: 'You took the first click they were allowed to make. Retention usually has another screen.',
    },
    fold: {
      title: 'Standard price',
      line: 'Perfect. We will leave the plan at $89. Thanks for being a customer.',
      lesson: 'Promo prices end on purpose. Accepting the new rate without asking is how the bill stays there.',
    },
    walk: {
      title: 'You switched',
      line: 'I will schedule the disconnect for the end of the cycle. You will get a confirmation email.',
      lesson: 'Canceling is clean when you would really switch. Say it as a plan, not as a bluff you hope they call.',
    },
    blow: {
      title: 'Call closed',
      line: 'I am closing the retention request. The price is $89, and this call is over.',
      lesson: 'Sarcasm and insults give a rep permission to stop helping. You can reject $89 and still be specific.',
    },
  },
  choices: {
    'open-anchor': {
      text: 'I want to stay, and the number that keeps me is $55 a month. That is the plan I priced.',
      coach: 'You anchored on a real quote, not on a wish. Jordan now has to beat a number, not a mood.',
    },
    'open-ask': {
      text: 'How does an existing customer get back near the promo price?',
      coach: 'How asks them to find the retention screen. Why asks them to defend $89.',
    },
    'open-time': {
      text: 'I am not deciding on this call. I will call retention tomorrow after I read the quote I have.',
      coach: 'A dated pause beats agreeing while you are still annoyed. Come back with the quote in front of you.',
    },
    'open-yes': {
      text: 'Okay. Leave it at $89.',
      coach: 'The standard price is the price they charge people who do not ask. You just volunteered.',
    },
    'band-market': {
      text: 'The quote in front of me is $55 for the same speed. What loyalty credit gets this account near that?',
      coach: 'You put a written price on the call. A feeling that the bill is high does not travel to a supervisor.',
    },
    'band-silence': {
      text: 'Stay quiet after the $79 offer.',
      coach: 'Seventy-nine was a first click. Silence asks whether there is another screen.',
    },
    'band-flinch': {
      text: '$79 would be a hard yes. That is still far from the plan I priced.',
      coach: 'A calm flinch says the one-click offer does not finish the call. Then wait.',
    },
    'band-take': {
      text: 'If you can do $79 with paperless, I will take it.',
      coach: 'You closed on the first number the tool was eager to give you.',
    },
    'grid-label': {
      text: 'It sounds like the tool is the constraint, and you would still rather keep the line.',
      coach: 'You labeled the script without calling Jordan a thief. The next sentence is often the exception.',
    },
    'grid-mirror': {
      text: 'What it returned.',
      coach: 'Mirroring the system sentence asks for the thing the system does not show on the first screen.',
    },
    'grid-yes': {
      text: 'If that is what the system says, I will pay $89.',
      coach: 'A screen is not a law. Retention exists because the screen is allowed to change.',
    },
    'pause-market': {
      text: 'I called back. The quote is $55 for the same speed. I would like this bill near that.',
      coach: 'You used the night. A callback without the quote is the same conversation.',
    },
    'pause-bundle': {
      text: 'If the base plan stays high, I need the modem fee and the late fee waived, in writing.',
      coach: 'When the headline price sticks, bundle the fees that still change what you pay.',
    },
    'pause-yes': {
      text: 'I looked. $89 is fine.',
      coach: 'You spent the pause and came back to the standard price.',
    },
    'data-trade': {
      text: 'I will turn on autopay and stay the year if you can match $55.',
      coach: 'You traded a term they want for the price you priced. Both halves belong in the same sentence.',
    },
    'data-split': {
      text: 'Let us split the difference and call the bill $79.',
      coach: 'Halfway between $89 and $55 is not a principle. It is just closer to their number.',
    },
    'data-yes': {
      text: '$67 for a year works. Apply it.',
      coach: 'You locked a real credit and stopped. Naming the disconnect was still available.',
    },
    'fills-hold': {
      text: '$67 helps. I can finish the call at $55 with autopay on.',
      coach: 'You did not grab the improved bill. You restated the quote and the trade.',
    },
    'fills-yes': {
      text: 'Yes. Set it to $67 and we can hang up.',
      coach: 'Ending the call is pleasant. The floor they just hinted at is the point of retention.',
    },
    'fills-batna': {
      text: 'I would rather stay. I also have a $55 plan ready to install, so $67 is not the end of this for me.',
      coach: 'Name a switch you would actually make. A fictional provider falls apart if they ask for the quote.',
    },
    'flinch-push': {
      text: 'Thank you for moving to $79. The quote I can show you is $55, and that is the bill I need for the year.',
      coach: 'You separated thanks from agreement, then put the written price back on the call.',
    },
    'flinch-yes': {
      text: '$79 is enough. Let us do paperless and be done.',
      coach: 'You bought relief. Ten dollars off an $89 bill is the smallest yes on their screen.',
    },
    'flinch-insult': {
      text: '$79 is a joke. You are gouging loyal customers.',
      coach: 'An insult gives the rep a reason to close the ticket. Reject the price and stay specific.',
    },
    'room-trade': {
      text: 'I will keep autopay and a twelve-month term. The price for that is $55.',
      coach: 'You sold the term they asked for at the price you already priced. Do not give the term and hope.',
    },
    'room-bundle': {
      text: 'I will do $67 for a year if autopay is the only extra and the modem fee is waived.',
      coach: 'You bundled the fee with a number they can approve, and you named what you will accept.',
    },
    'room-yes': {
      text: 'Leave the tool where it is. I will pay $89.',
      coach: 'You found the supervisor path and declined it.',
    },
    'exception-ask': {
      text: 'What would it take to attach a credit that lands at $55, not $67?',
      coach: 'What asks them to open the next screen. Why asks them to defend the script.',
    },
    'exception-yes': {
      text: 'Then apply the $22 credit. $67 is acceptable.',
      coach: 'You took the exception they offered. Asking what the floor costs was still open.',
    },
    'exception-batna': {
      text: '$67 is closer. The install I priced is $55, so that is the number that keeps the line here.',
      coach: 'Use the quote you have. Do not invent a second provider to sound tougher.',
    },
    'bundle-mid': {
      text: '$67 a month, modem fee waived, autopay on. If that is the note on the account, I will stay.',
      coach: 'A specific bundle is easier to click than "make it lower."',
    },
    'bundle-high': {
      text: 'The package is $55, autopay, and a twelve-month term. I can say yes to that now.',
      coach: 'You anchored the whole package, including the term they wanted, at the quote you can show.',
    },
    'bundle-yes': {
      text: 'Never mind the fees. I will just pay $89.',
      coach: 'Dropping the ask after you built it teaches them the next caller should not bother.',
    },
    'pressure-return': {
      text: 'I am not canceling if we land at $55 with autopay. That is a yes today.',
      coach: 'You answered "are you canceling?" with a condition you mean, not with a performance.',
    },
    'pressure-walk': {
      text: 'Please schedule the disconnect. I am switching to the plan I priced.',
      coach: 'Cancel only if you would. A bluff you reverse trains the next rep to wait you out.',
    },
    'pressure-yes': {
      text: 'No, do not cancel. Leave it at $89.',
      coach: 'You threatened to leave and then took the opening price. The next no will sound thinner.',
    },
    'peak-sign': {
      text: 'Agreed. $55 for twelve months, autopay on. Text me the confirmation.',
      coach: 'You restated the price, the term, and the proof, then stopped.',
    },
    'peak-ease': {
      text: 'Could we just do $67 so nobody has to get a supervisor?',
      coach: 'You had the match and gave it back to keep the call comfortable. Comfort cost $12 a month.',
    },
  },
}
