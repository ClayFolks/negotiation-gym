import { formatMoney } from '../format'
import type { ScenarioPack } from './build'

const offered = 62800

export const raisePack: ScenarioPack = {
  id: 'raise',
  title: 'The one-on-one',
  kicker: 'Pay review',
  blurb: 'Andre opened with a 3% cycle, to $62,800. You make $61,000 and the year was bigger than 3%.',
  stake: 'Up to $7,000 a year above the cycle',
  minutes: 6,
  counterpart: { name: 'Andre Ellis', role: 'Your manager, Bright Harbor Credit Union' },
  setting:
    'It is your review, door half shut. Andre has already typed 3% into the form. You want the form to change before he submits it. The people and prices in this room are fictional.',
  want: 'Get the raise above the standard cycle without turning the meeting into a resignation.',
  opening: offered,
  direction: 'higher',
  table: { fold: 0, low: 2000, mid: 5000, high: 7000 },
  openingLabel: '$62,800 proposed salary',
  wonNoun: 'a year above the 3% offer',
  finish: (gain) => `${formatMoney(offered + gain)} salary`,
  won: (gain) => gain,
  lines: {
    open: 'I put you in at the standard cycle, 3%, which takes you to $62,800. It is what I am giving the whole team.',
    band: 'Seventy thousand is a promotion number, not a cycle number. The most I could imagine arguing is $64,800.',
    grid: 'Compensation built the grid in January. I am supposed to stay inside 3%.',
    pause: 'You can have until Friday. Bring me something I can show my director.',
    data: 'If you want $67,800 I can try. That is already a different conversation than the cycle.',
    fills: 'What if I take $67,800 to the director and we stop there?',
    flinch: 'Do not look at me like that. I can probably get $64,800 approved without a fight.',
    room: 'The grid is the grid. I can move if you will own the Saturday deployment through June.',
    exception: 'Between us, I have broken the cycle before. $67,800 is the highest I have landed for this job level.',
    bundle: 'If I cannot move base the way you want, what are you actually trying to solve? Title, the on-call, a review date?',
    pressure: 'Are you telling me you will leave over this cycle?',
    peak: 'I will go to bat for $69,800, effective next pay period, if you lead the migration and we confirm Friday.',
  },
  endings: {
    best: {
      title: 'Above the cycle',
      line: 'All right. I will submit $69,800 and note that you are leading the migration. Send me a yes on Friday.',
      lesson: 'You refused the form, gave him a number he could carry upstairs, and priced the work he actually needed.',
    },
    solid: {
      title: 'A real raise',
      line: 'I will take $67,800 up. If it sticks, we update the form this week.',
      lesson: 'You got out of the 3% script. The last step was available if you had tied it to the migration.',
    },
    thin: {
      title: 'Barely off the form',
      line: 'Fine. $64,800, and we do not reopen this until next cycle.',
      lesson: 'You took the first number that felt less small. He had not spent any political capital yet.',
    },
    fold: {
      title: 'Cycle accepted',
      line: 'Good. I will submit $62,800 with the rest of the team. Thank you for being easy.',
      lesson: 'Calling 3% fair makes it the value of your year. Easy is not a compensation strategy.',
    },
    walk: {
      title: 'You declined the frame',
      line: 'All right. The cycle stands for now. If you are looking, I would rather you tell me before you decide.',
      lesson: 'You refused a bad frame without inventing another offer or resigning in the room. The money is still unresolved.',
    },
    blow: {
      title: 'Meeting over',
      line: 'We are done. Take the 3% or leave it, but do not talk to me like that. This topic is closed for the year.',
      lesson: 'An insult lets him end the meeting and still feel fair. You can reject 3% without putting him on trial.',
    },
  },
  choices: {
    'open-anchor': {
      text: 'The work moved past the cycle. I am asking for $70,000.',
      coach: 'You named a number above the form he already filled in. Now he has to respond to $70,000, not to 3%.',
    },
    'open-ask': {
      text: 'How did you land on 3% for this year?',
      coach: 'How pulls out the rule he is hiding behind. Why would make him defend it.',
    },
    'open-time': {
      text: 'I want to look at the cycle against the market. Can I come back Friday?',
      coach: 'A dated pause keeps you from accepting a form in the room where you still feel loyal.',
    },
    'open-yes': {
      text: 'Three percent is fair. Thank you.',
      coach: 'Calling it fair makes it true. You just agreed the standard cycle is the value of the year you had.',
    },
    'band-market': {
      text: 'Roles like mine are posting closer to $70,000. I am asking you to take $67,800 to the director.',
      coach: 'You gave him a figure he can carry upstairs, tied to postings rather than to how hard the year felt.',
    },
    'band-silence': {
      text: 'Wait. Do not fill the pause.',
      coach: 'He floated $64,800 as something he could imagine. Silence lets him improve it.',
    },
    'band-flinch': {
      text: '$64,800 would be a hard yes. That barely clears the cycle.',
      coach: 'A calm flinch says the first counter does not work. Keep your voice ordinary, then wait.',
    },
    'band-take': {
      text: 'If you can do $64,800, I will take it and we can move on.',
      coach: 'You closed on a number he had not even taken upstairs.',
    },
    'grid-label': {
      text: 'It sounds like the January grid is the constraint, not the work this year.',
      coach: 'You named the grid as the obstacle without calling Andre cheap. The correction is the useful part.',
    },
    'grid-mirror': {
      text: 'Inside 3%.',
      coach: 'Mirroring his last words asks for the exception without a speech.',
    },
    'grid-yes': {
      text: 'Then I will take the 3%.',
      coach: 'A grid is a memo. You treated it like a law.',
    },
    'pause-market': {
      text: 'I looked. Similar roles are posting near $70,000. I would like you to take $67,800 up.',
      coach: 'You used the days. A pause without a number is just a delay.',
    },
    'pause-bundle': {
      text: 'If base has to stay near the cycle, I need a title change and a mid-year review on the calendar.',
      coach: 'When base is stuck, bundle terms that still change your year: title, review date, the on-call.',
    },
    'pause-yes': {
      text: 'I thought about it. $62,800 is fine.',
      coach: 'You spent the pause and came back to the same yes.',
    },
    'data-trade': {
      text: 'I will lead the migration. Take $69,800 up with that, and I will confirm Friday.',
      coach: 'You paired the number with the work he needs. If-then beats hoping he can do better.',
    },
    'data-split': {
      text: 'Let us meet in the middle at $64,800 and be done.',
      coach: 'The middle between his cycle and your ask mostly rewards the cycle.',
    },
    'data-yes': {
      text: '$67,800 is enough. Thank you for taking it up.',
      coach: 'You locked a real raise and stopped. The migration was still an unpriced trade.',
    },
    'fills-hold': {
      text: '$67,800 is movement. I can say yes at $69,800, and I will own the migration.',
      coach: 'You did not grab the improved number. You priced the last step in work he wants done.',
    },
    'fills-yes': {
      text: 'Yes. Take $67,800 up and we are finished.',
      coach: 'Closing is good. Closing before you price the extra work leaves the top number unsaid.',
    },
    'fills-batna': {
      text: 'I want to stay. I also have a conversation open at the market, so the cycle is not a number I can shake on.',
      coach: 'Say this only if the other conversation is real. An invented offer is the fastest way to lose his trust.',
    },
    'flinch-push': {
      text: 'Thank you for moving off 3%. The number I can stand behind is $69,800, with me leading the migration.',
      coach: 'You separated gratitude from agreement, then put your number back with a trade.',
    },
    'flinch-yes': {
      text: '$64,800 works. Let us do that.',
      coach: 'You ended the discomfort by taking the first number that felt less insulting.',
    },
    'flinch-insult': {
      text: 'Three percent is an insult after the year I had.',
      coach: 'Insult puts him on trial. He can end the meeting to protect his pride and still feel fair.',
    },
    'room-trade': {
      text: 'I will own the Saturday deployment through June. I want $69,800 for taking that on.',
      coach: 'You sold the pain he wants gone, at a price. Do not take the Saturdays and hope the money follows.',
    },
    'room-bundle': {
      text: '$67,800, and a mid-year review on the calendar. I will own the deployment if those are in writing.',
      coach: 'You bundled a review date with a number he can approve, and you named the work.',
    },
    'room-yes': {
      text: 'I will stay inside the grid.',
      coach: 'He offered discretion and you declined it out of politeness.',
    },
    'exception-ask': {
      text: 'What would it take to land $69,800 the way you have landed $67,800 before?',
      coach: 'What asks him to design the path. You used his own exception as proof the cycle bends.',
    },
    'exception-yes': {
      text: 'Then please take $67,800. I will say yes to that.',
      coach: 'You caught the exception and closed. The cost of the next number was still an open question.',
    },
    'exception-batna': {
      text: 'I am relieved $67,800 is real here. The other conversation is at the market, and $69,800 makes staying easy.',
      coach: 'A BATNA is leverage only when you would take it. If you would not leave, do not imply you will.',
    },
    'bundle-mid': {
      text: '$67,800 base and a mid-year review on the calendar. I will lead the migration if those are in writing.',
      coach: 'Both terms, and the work, in one sentence. A bundle is specific.',
    },
    'bundle-high': {
      text: 'The package is $69,800, a mid-year review, and me leading the migration. I can agree today.',
      coach: 'You anchored a package, which gives his director more than one reason to say yes.',
    },
    'bundle-yes': {
      text: 'Forget the package. I will take the 3%.',
      coach: 'Dropping a package you just built teaches him your asks were optional.',
    },
    'pressure-return': {
      text: 'I am not resigning in this meeting. I will say yes to $69,800, and I will lead the migration.',
      coach: 'You answered "will you leave?" with a condition, not a threat and not a surrender.',
    },
    'pressure-walk': {
      text: 'I will not pretend 3% is the market. I am going to keep working while I look, and I will not invent an offer I do not have.',
      coach: 'You declined the frame without a fake resignation. That is a clean walk when you do not yet have another job.',
    },
    'pressure-yes': {
      text: 'No. I will take the $62,800.',
      coach: 'You raised leaving and then took the opening number. Next time your no will be harder to believe.',
    },
    'peak-sign': {
      text: 'Submit $69,800. I will lead the migration, and I will confirm Friday.',
      coach: 'You restated the number, the work, and the date, then stopped talking.',
    },
    'peak-ease': {
      text: 'Could we do $67,800 and not make a production of it?',
      coach: 'You had his top number and gave some back to feel easy. Easy had a price.',
    },
  },
}
