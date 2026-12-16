import { formatMoney } from '../format'
import type { ScenarioPack } from './build'

const proposed = 1650

export const rentPack: ScenarioPack = {
  id: 'rent',
  title: 'The renewal notice',
  kicker: 'Lease renewal',
  blurb: 'The notice takes your rent from $1,450 to $1,650. You pay on time and you have seen another place.',
  stake: 'Up to $150 a month',
  minutes: 6,
  counterpart: { name: 'Ife Okonkwo', role: 'Property manager' },
  setting:
    'You are in the building office with the renewal notice. You want to stay. You have also walked through another apartment at a number that works, and you would give proper notice if you leave. The people and prices in this room are fictional.',
  want: 'Renew closer to $1,500 without a fight about the lease you still have to honor.',
  opening: proposed,
  direction: 'lower',
  table: { fold: 0, low: 40, mid: 100, high: 150 },
  openingLabel: '$1,650 proposed rent',
  wonNoun: 'over the next year',
  finish: (gain) => `${formatMoney(proposed - gain)} a month`,
  won: (gain) => gain * 12,
  lines: {
    open: 'The renewal is $1,650 starting the first. That is the new rate for the building.',
    band: '$1,450 is last year\'s lease. I could come down to $1,610 if you sign for fourteen months.',
    grid: 'Ownership set $1,650 for every renewal on your floor. I do not write the sheet.',
    pause: 'You can have the week. The notice stands until we both sign something else.',
    data: 'If you sign by Friday I can do $1,550. That is the number I can defend to ownership.',
    fills: 'Would $1,550 end this, if I include the new fridge in the lease?',
    flinch: 'I can do $1,610. That is me bending the notice.',
    room: 'The sheet says $1,650. I can move if you take fourteen months and keep the direct debit.',
    exception: 'For tenants who have never been late, I have done $1,550. That is the exception, not the sheet.',
    bundle: 'If the rent itself is hard to move, what would make staying worth it? The fridge, parking, a longer term?',
    pressure: 'Should I list the unit?',
    peak: 'I will renew you at $1,500 for fourteen months, fridge included, if you sign before Friday.',
  },
  endings: {
    best: {
      title: 'Renewed at 1,500',
      line: 'Then we are set. $1,500, fourteen months, fridge in the lease. I will have the papers Friday.',
      lesson: 'You treated the notice as an opening, used another apartment as a real alternative, and traded a longer term.',
    },
    solid: {
      title: 'A hundred off the notice',
      line: 'I will write the renewal at $1,550. Sign by Friday and the fridge stays in.',
      lesson: 'You moved a building-wide notice. The last $50 was available if you priced the term she wanted.',
    },
    thin: {
      title: 'A small bend',
      line: 'All right. $1,610 on a fourteen-month lease. I will send it over.',
      lesson: 'You accepted the first bend in the notice. She still had a number she could defend.',
    },
    fold: {
      title: 'Notice accepted',
      line: 'Thank you. I will leave the renewal at $1,650 and send the standard lease.',
      lesson: 'A renewal notice is often the ask, not the contract. Signing it unread is a $200 monthly raise you pay.',
    },
    walk: {
      title: 'You gave notice',
      line: 'I understand. Send the written notice the lease requires, and we will list the unit after that.',
      lesson: 'Leaving is clean when you would really go, and when you still honor the notice the lease already requires.',
    },
    blow: {
      title: 'Notice stands',
      line: 'We will leave the notice at $1,650. I do not negotiate with insults. You can sign it or give notice.',
      lesson: 'An attack lets her stop talking and still feel professional. You can reject $1,650 and stay precise.',
    },
  },
  choices: {
    'open-anchor': {
      text: 'I want to stay. I am asking to renew at $1,450, which is what a similar unit I toured is asking.',
      coach: 'You anchored below the notice with a real comp. She now has to answer $1,450, not her sheet.',
    },
    'open-ask': {
      text: 'How did ownership land on $1,650 for this unit?',
      coach: 'How asks for the sheet\'s logic. Why asks her to defend the increase.',
    },
    'open-time': {
      text: 'I need the week to compare this with the other place I toured. I will answer Friday.',
      coach: 'A dated pause beats signing a notice in the office because you like the building.',
    },
    'open-yes': {
      text: 'I will sign the renewal at $1,650.',
      coach: 'The notice feels official. It is still an ask. You just accepted a $200 increase.',
    },
    'band-market': {
      text: 'The other unit is $1,500. If you can do $1,550 and put it in the lease, I can sign Friday.',
      coach: 'You gave her a comp and a number she can defend upstairs, plus a date.',
    },
    'band-silence': {
      text: 'Stay quiet after $1,610.',
      coach: 'Fourteen months at $1,610 was a first bend. Silence asks whether the sheet moves further.',
    },
    'band-flinch': {
      text: '$1,610 would be a hard yes. That is still a steep step from $1,450.',
      coach: 'A calm flinch says the first concession does not finish it. Then wait.',
    },
    'band-take': {
      text: 'If $1,610 is the renewal, I will sign the fourteen months.',
      coach: 'You closed on the first number she imagined, before she talked to ownership.',
    },
    'grid-label': {
      text: 'It sounds like the sheet is the constraint, and you would rather not turn the unit.',
      coach: 'You named the sheet without accusing her. Turnover is her real cost, and the label lets her say so.',
    },
    'grid-mirror': {
      text: 'You do not write the sheet.',
      coach: 'Mirroring the policy asks for the exception she is allowed to make anyway.',
    },
    'grid-yes': {
      text: 'Then I will sign what ownership wrote.',
      coach: 'A sheet is a starting memo. You treated it as the lease.',
    },
    'pause-market': {
      text: 'I compared them. The other place is $1,500. I can sign Friday at $1,550.',
      coach: 'You used the week. Coming back without the other rent is just a delay.',
    },
    'pause-bundle': {
      text: 'If the rent stays near the notice, I need the fridge replaced and one parking spot written in.',
      coach: 'When the headline rent sticks, bundle terms that still change what you get for it.',
    },
    'pause-yes': {
      text: 'I thought about it. I will sign at $1,650.',
      coach: 'You spent the week and came back to the notice.',
    },
    'data-trade': {
      text: 'I will take fourteen months at $1,500, direct debit stays, and I will sign Friday.',
      coach: 'You traded the longer term she can sell upstairs for the rent you can live with.',
    },
    'data-split': {
      text: 'Let us split the notice and last year\'s rent. Call it $1,610.',
      coach: 'Halfway between $1,450 and $1,650 rewards the increase. Split only if that figure is your number.',
    },
    'data-yes': {
      text: '$1,550 is fair. I will sign Friday.',
      coach: 'You locked a real cut and stopped. The fourteen-month trade was still open.',
    },
    'fills-hold': {
      text: '$1,550 with the fridge is movement. I can sign at $1,500 on fourteen months.',
      coach: 'You did not grab the improved rent. You priced the term she already hinted she wanted.',
    },
    'fills-yes': {
      text: 'Yes. $1,550 and the fridge, and we are done.',
      coach: 'Closing is good. The last step to $1,500 was the term, and you left it unsaid.',
    },
    'fills-batna': {
      text: 'I would rather stay. The other place is $1,500, so I need this renewal at that number to stop looking.',
      coach: 'Name an apartment you would actually take. A fictional listing fails if she asks the address.',
    },
    'flinch-push': {
      text: 'Thank you for moving off $1,650. The other unit is $1,500, and that is the renewal I can sign.',
      coach: 'You separated thanks from agreement, then put the comp back on the table.',
    },
    'flinch-yes': {
      text: '$1,610 is enough. Send the fourteen-month lease.',
      coach: 'You bought an end to the conversation. Forty dollars off a two-hundred-dollar increase is a thin yes.',
    },
    'flinch-insult': {
      text: '$1,610 is an insult after three years of on-time rent.',
      coach: 'An insult lets her stop negotiating and still feel professional. Reject the notice, not her.',
    },
    'room-trade': {
      text: 'I will take fourteen months and keep direct debit. The rent for that is $1,500.',
      coach: 'You sold the term she asked for at a price. Do not give the months and hope the rent follows.',
    },
    'room-bundle': {
      text: 'I will sign $1,550 for fourteen months if the fridge replacement is in the lease.',
      coach: 'You bundled a repair with a number she can defend, and you named the term.',
    },
    'room-yes': {
      text: 'I will just sign the sheet at $1,650.',
      coach: 'She offered room and you handed it back.',
    },
    'exception-ask': {
      text: 'What would it take to do $1,500 for a tenant who has never been late?',
      coach: 'What asks her to design the exception. You used her own history of bending the sheet.',
    },
    'exception-yes': {
      text: 'Then write $1,550. I will sign that.',
      coach: 'You took the exception. Asking what the next fifty dollars costs was still open.',
    },
    'exception-batna': {
      text: '$1,550 is closer. The place I toured is $1,500, so that is the number that keeps me in the building.',
      coach: 'Use the tour you took. Do not invent a second apartment to sound firmer.',
    },
    'bundle-mid': {
      text: '$1,550, fridge in the lease, fourteen months. If that is the paper, I will sign Friday.',
      coach: 'A specific bundle is easier for her to take upstairs than "can you do better."',
    },
    'bundle-high': {
      text: 'The package is $1,500, the fridge, and fourteen months. I can sign that this week.',
      coach: 'You anchored the whole package, including the term ownership likes, at the comp you have.',
    },
    'bundle-yes': {
      text: 'Forget the extras. I will sign $1,650.',
      coach: 'Dropping the bundle teaches her the ask was optional.',
    },
    'pressure-return': {
      text: 'Do not list it. I will sign at $1,500 for fourteen months, and I will do it Friday.',
      coach: 'You answered "should I list it?" with a condition you mean, not with a threat.',
    },
    'pressure-walk': {
      text: 'Please do not list it until I send written notice the way the lease requires. I am going to move.',
      coach: 'Leaving is clean when you would go, and when you still follow the notice clause you already signed.',
    },
    'pressure-yes': {
      text: 'No, do not list it. I will sign $1,650.',
      coach: 'You raised moving and then took the notice. The next limit will be harder to believe.',
    },
    'peak-sign': {
      text: 'Agreed. $1,500, fourteen months, fridge in the lease. I will sign Friday.',
      coach: 'You restated the rent, the term, and the day, then stopped.',
    },
    'peak-ease': {
      text: 'Could we do $1,550 so you do not have to fight ownership?',
      coach: 'You had $1,500 and gave $50 back to feel easy. That is $600 over the year.',
    },
  },
}
