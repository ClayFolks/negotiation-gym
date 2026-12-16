import { formatMoney } from '../format'
import type { ScenarioPack } from './build'

const open = 68000

export const salaryPack: ScenarioPack = {
  id: 'salary',
  title: 'The offer call',
  kicker: 'First job',
  blurb: 'Priya has a new-grad offer at $68,000. In this room, similar listings sit higher.',
  stake: 'Up to $8,000 in first-year base',
  minutes: 6,
  counterpart: { name: 'Priya Shah', role: 'Hiring manager, Northline Analytics' },
  setting:
    'You are on a video call. Priya has the offer letter open and would like an answer this week. You want the job. You also have a note of listings for the same title. The people and prices in this room are fictional.',
  want: 'Move the offer up without losing the seat.',
  opening: open,
  direction: 'higher',
  table: { fold: 0, low: 3000, mid: 6000, high: 8000 },
  openingLabel: '$68,000 base salary',
  wonNoun: 'more base salary per year',
  finish: (gain) => `${formatMoney(open + gain)} base salary`,
  won: (gain) => gain,
  lines: {
    open: 'We are glad it is you. The offer for the junior analyst role is $68,000 base, with the standard benefits. We would love an answer this week.',
    band: 'Eighty thousand is outside the new-grad band. If you were close, I could ask finance about $71,000.',
    grid: 'Sixty-eight is the new-grad grid. Human resources is pretty firm about staying on it.',
    pause: 'Thursday is fair. I will hold the seat. What do you want to look at?',
    data: 'I can defend $74,000 to finance. Anything above that needs a reason they will believe.',
    fills: 'If I could get the letter to $74,000, would we be finished?',
    flinch: 'I do not want this to feel like a standoff. I can do $71,000.',
    room: 'The grid is real. I do have a little discretion if you can start on the 2nd.',
    exception: 'Firm for the posting. For the right person, I have gone to $74,000.',
    bundle: 'If base is stuck on the grid, what else would make the offer work for you?',
    pressure: 'I want to be direct. Are you turning the role down?',
    peak: 'I can do $76,000 if you start on the 2nd and sign by Friday. That is the top of my discretion.',
  },
  endings: {
    best: {
      title: 'Signed at the top',
      line: 'Then we are agreed. I will send the letter at $76,000 today. I am glad you pushed honestly.',
      lesson: 'You treated the first offer as a start, put a reason under a higher number, and traded a date for the last step.',
    },
    solid: {
      title: 'A clean close at 74',
      line: 'I will update the letter to $74,000. Welcome to the team.',
      lesson: 'You moved the number with something finance can repeat, and you closed. One trade was still sitting on the table.',
    },
    thin: {
      title: 'You shook on the first concession',
      line: 'All right. I will note $71,000 and send the packet. We are set.',
      lesson: 'Their first better number is often a test, not a ceiling. Closing there feels like relief and costs you the rest.',
    },
    fold: {
      title: 'Accepted as offered',
      line: 'Wonderful. I will send everything at $68,000. We are excited to have you.',
      lesson: 'A fast yes feels gracious. On a first salary it sets the base that later raises grow from.',
    },
    walk: {
      title: 'You kept looking',
      line: 'I understand. We will keep the search open, and I hope we meet again.',
      lesson: 'Walking is clean when the number cannot reach your alternative. Say it without a threat you do not mean.',
    },
    blow: {
      title: 'Offer pulled',
      line: 'I am going to stop us here and rescind the offer. This stopped being a negotiation.',
      lesson: 'Heat about the person gives them a reason to walk. You can refuse a number and still be someone they want to hire.',
    },
  },
  choices: {
    'open-anchor': {
      text: 'Thank you. I want the role, and I am looking at $80,000 given the market.',
      coach: 'You put a specific number above the offer on the table without apologizing. That anchor is what the rest of the call orbits.',
    },
    'open-ask': {
      text: 'How did the team arrive at $68,000?',
      coach: 'A how-question makes Priya explain the number. You learn whether you are facing a grid, a budget, or a habit.',
    },
    'open-time': {
      text: 'I am glad to have the offer. I would like until Thursday to read the letter carefully.',
      coach: 'Asking for time stops a grateful yes. Naming Thursday makes the pause feel reliable.',
    },
    'open-yes': {
      text: 'This is wonderful. I accept.',
      coach: 'The first number feels like a compliment. On a starting salary it is also the base every later raise grows from.',
    },
    'band-market': {
      text: 'Listings for this title in the city run from $74,000 to $80,000. I would like to be at $77,000.',
      coach: 'You swapped a feeling for a range she can repeat to finance. That is a criterion, not "I deserve more."',
    },
    'band-silence': {
      text: 'Say nothing. Let Priya fill the silence.',
      coach: 'After a soft counter, silence does the work. The next sentence you add is often a discount.',
    },
    'band-flinch': {
      text: 'Seventy-one would be a hard yes for me.',
      coach: 'A calm flinch says the number does not work. Then you actually have to stop talking.',
    },
    'band-take': {
      text: 'If $71,000 is real, I will take it.',
      coach: 'You closed on the first concession. She had not taken anything to finance yet.',
    },
    'grid-label': {
      text: 'It sounds like the grid is the constraint, more than the budget for this seat.',
      coach: 'You named the constraint without calling her cheap. People correct a label, and the correction is the useful part.',
    },
    'grid-mirror': {
      text: 'Pretty firm.',
      coach: 'Repeating her last words, then waiting, often pulls out the exception under the policy.',
    },
    'grid-yes': {
      text: 'If the grid is the grid, I will take $68,000.',
      coach: 'A policy is a sentence she has to say. It is not automatically the ceiling.',
    },
    'pause-market': {
      text: 'I used the time. Comparable roles list from $74,000 to $80,000, and I would like $77,000.',
      coach: 'The pause paid off because you came back with a range and a number, not just a delay.',
    },
    'pause-bundle': {
      text: 'If base stays on the grid, I need a signing bonus and a six-month review in the letter.',
      coach: 'When one term is stuck, bundle others that still change the offer and ask for them together.',
    },
    'pause-yes': {
      text: 'I thought it through. $68,000 works.',
      coach: 'Time only helps if you use it. Coming back with the same yes is the same deal.',
    },
    'data-trade': {
      text: 'I can start on the 2nd, and I will sign this week if we can put $76,000 in the letter.',
      coach: 'You traded a start date and a fast signature for the last step up. Say the if and the then together.',
    },
    'data-split': {
      text: 'Let us split it and call it $71,000.',
      coach: 'Halfway sounds fair and mostly rewards the low opening. Split only when the middle is actually your number.',
    },
    'data-yes': {
      text: '$74,000 works. I will accept.',
      coach: 'You closed a real gain. Her line about needing a reason was still an open door to $76,000.',
    },
    'fills-hold': {
      text: '$74,000 is real movement. I can commit at $76,000, and I will start whenever you need.',
      coach: 'You acknowledged the move without grabbing it, then restated your number.',
    },
    'fills-yes': {
      text: 'Yes. $74,000 and we are done.',
      coach: 'Closing is a skill. Closing before the last trade leaves the top of her discretion unsaid.',
    },
    'fills-batna': {
      text: 'I should be straight. I have another process near the market, so I need to be closer to that to say yes.',
      coach: 'A real alternative is your BATNA. Name it as information. Do not invent a company if she asks who.',
    },
    'flinch-push': {
      text: 'I appreciate $71,000. The range I can defend is still $74,000 to $80,000, so $76,000 lets me sign this week.',
      coach: 'You thanked her for the move, then put the market back under your number. Gratitude is not agreement.',
    },
    'flinch-yes': {
      text: '$71,000 is enough. Please send the letter.',
      coach: 'You ended the discomfort by taking the first relief she offered. Relief is not the same as the number.',
    },
    'flinch-insult': {
      text: '$71,000 is insulting for this role.',
      coach: 'Insulting attacks her, so she can defend her pride by pulling the offer. Refuse the number, not the person.',
    },
    'room-trade': {
      text: 'I can start on the 2nd. In exchange I would like $76,000.',
      coach: 'If-then makes the concession feel earned. You gave the date she wanted and named the price.',
    },
    'room-bundle': {
      text: 'I will take $74,000 if a six-month salary review is written into the letter.',
      coach: 'You bundled a review with a number she can approve. The review does not spend today\'s budget.',
    },
    'room-yes': {
      text: 'Then I will stay on the grid.',
      coach: 'You found her discretion and handed it back. The interesting part was the little room, not the grid.',
    },
    'exception-ask': {
      text: 'What would make $76,000 possible for the right person?',
      coach: 'What-questions ask her to build the path. Why-questions ask her to defend $68,000.',
    },
    'exception-yes': {
      text: 'Then $74,000 works for me. I will take it.',
      coach: 'You heard the exception and closed. Asking what it would take to go further was still available.',
    },
    'exception-batna': {
      text: 'I am glad $74,000 is possible. Another team is moving at the market, so $76,000 makes this an easy yes.',
      coach: 'Use a BATNA you actually have. A fictional offer collapses the moment she asks who.',
    },
    'bundle-mid': {
      text: '$74,000 and a written six-month review. If those are in the letter, I will sign Thursday.',
      coach: 'A bundle is easier to approve than an open-ended request for more. You named both terms and the day you will say yes.',
    },
    'bundle-high': {
      text: 'The package that works is $76,000, a six-month review, and your start date. I can say yes to that today.',
      coach: 'You anchored a package, not only a salary, and gave her a reason to go back to finance.',
    },
    'bundle-yes': {
      text: 'Let us not complicate it. I will take $68,000.',
      coach: 'Dropping the bundle after you built it teaches her that the extras were optional.',
    },
    'pressure-return': {
      text: 'I am not turning it down. I will say yes at $76,000, and I can start on the 2nd.',
      coach: 'You answered the fear of losing you with a specific yes. That is a trade, not a standoff.',
    },
    'pressure-walk': {
      text: 'I am going to decline. I want the work, and I need the number nearer the market, so I am continuing the search.',
      coach: 'Walking is clean when you would really go. No speech, no fake leverage, no apology for having a standard.',
    },
    'pressure-yes': {
      text: 'No. I will take the original $68,000.',
      coach: 'Reversing a no this quickly trains her to ignore the next limit you set.',
    },
    'peak-sign': {
      text: 'Agreed. Send the letter at $76,000 and I will sign Friday.',
      coach: 'You summarized the number and the next step, then stopped. More talking after a yes only blurs it.',
    },
    'peak-ease': {
      text: 'Could we make it $74,000 and skip the rush?',
      coach: 'You had the top of her range and negotiated yourself down to feel agreeable. Agreeable just cost $2,000 a year.',
    },
  },
}
