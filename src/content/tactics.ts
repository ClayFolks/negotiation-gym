import { TACTIC_IDS, type TacticId } from '../engine/types'

export interface Tactic {
  id: TacticId
  name: string
  summary: string
  when: string
  phrasing: string[]
  mistake: string
}

export const TACTICS: Tactic[] = [
  {
    id: 'anchoring',
    name: 'Anchoring',
    summary: 'The first specific number pulls every later number toward it.',
    when: 'You know a defensible range and you are willing to say a figure out loud before they lock theirs.',
    phrasing: [
      'I am looking at $80,000.',
      'Out the door, I am at $14,500 for the car alone.',
      'My rate for this scope is $85 an hour.',
    ],
    mistake: 'Apologizing for the number, or picking a round figure you cannot explain if they ask how you got there.',
  },
  {
    id: 'silence',
    name: 'Silence',
    summary: 'After you ask, quiet does the work. People fill it with concessions.',
    when: 'You have made a clear ask and their answer sounds soft, tentative, or unfinished.',
    phrasing: [
      'Say the number. Then stop.',
      'A nod is enough. Let them take the next sentence.',
    ],
    mistake: 'Filling the pause with a discount you did not mean to offer. The second sentence is often where the money goes.',
  },
  {
    id: 'batna',
    name: 'BATNA',
    summary: 'Your best alternative to a deal is the reason a no is believable.',
    when: 'You actually have another option, or you can walk without pretending.',
    phrasing: [
      'I have another process near the market. I can say yes here at 76.',
      'I priced a plan at $55. I would rather stay if we can get close to that.',
    ],
    mistake: 'Inventing an offer. If they ask who, the number and your credibility leave together.',
  },
  {
    id: 'bundling',
    name: 'Bundling',
    summary: 'Trade a package of terms when one line is stuck.',
    when: 'Salary, rent, or the posted rate will not move, but a bonus, a review date, scope, or fees still can.',
    phrasing: [
      'If base stays on the grid, I need a signing bonus and a six-month review in the letter.',
      'At $65 the launch emails are included. At $35 they are a separate estimate.',
    ],
    mistake: 'Adding demands and giving nothing. A bundle works better as a trade than as a longer wish list.',
  },
  {
    id: 'time',
    name: 'Asking for time',
    summary: 'A short, dated pause beats a yes you make while you feel flattered or rushed.',
    when: 'You do not have the market fact yet, or the room wants an answer in the same breath as the offer.',
    phrasing: [
      'Thank you. I would like until Thursday to review the whole offer.',
      'I will send a note tomorrow with a number I can stand behind.',
    ],
    mistake: 'Disappearing. A pause without a date feels like a no, and you lose the right to come back specific.',
  },
  {
    id: 'mirroring',
    name: 'Mirroring',
    summary: 'Repeat their last few words, then wait. The exception often follows.',
    when: 'They have given you a policy sentence and you want the real constraint under it.',
    phrasing: ['Pretty firm.', 'The standard price.', 'Inside 3%.'],
    mistake: 'Using it as a trick on every sentence. Mirror once, then ask a real question.',
  },
  {
    id: 'labeling',
    name: 'Labeling',
    summary: 'Name their constraint or feeling without agreeing to the number.',
    when: 'The talk is tense, or they are hiding behind a rule, a grid, or a script.',
    phrasing: [
      'It sounds like the grid is the constraint, not the work.',
      'It sounds like the tool is locked, and you still want to keep the account.',
    ],
    mistake: 'Turning the label into an accusation. "You are lowballing me" makes them defend themselves instead of the number.',
  },
  {
    id: 'calibrated',
    name: 'Calibrated questions',
    summary: 'How and what make them solve it with you. Why makes them defend it.',
    when: 'You need the story behind a number, or a path from their figure to yours.',
    phrasing: [
      'How did you arrive at 68?',
      'What would make 76 possible?',
      'Which of these fees are actually optional?',
    ],
    mistake: '"Why is this offer so low?" Why is a trial. They answer it by justifying the number.',
  },
  {
    id: 'market',
    name: 'Market data',
    summary: 'A listing, a quote, or a written comp travels further than "I feel I deserve more."',
    when: 'You can point at something outside the room: a posting, another apartment, a competitor bill, a sold car.',
    phrasing: [
      'Comparable roles in this city are listing $74,000 to $80,000.',
      'The plan I priced is $55 a month for the same speed.',
    ],
    mistake: 'Citing a number you cannot show, or confusing your effort with a criterion they can take to a boss.',
  },
  {
    id: 'flinch',
    name: 'The flinch',
    summary: 'A calm reaction that their number does not work, followed by quiet.',
    when: 'The figure is worse than you expected and you do not want to counter in the same breath.',
    phrasing: [
      'Seventy-one would be a hard yes for me.',
      'That out-the-door number is a difficult yes.',
    ],
    mistake: 'Performing outrage. A flinch is information. An attack gives them a reason to end the talk.',
  },
  {
    id: 'trade',
    name: 'If-then trades',
    summary: 'Give something they want in the same sentence as the term you want.',
    when: 'You know what they value: a start date, a longer lease, a yes today, a tighter scope, a review on the calendar.',
    phrasing: [
      'If you can do 76, I will start on the 2nd and sign Friday.',
      'I will take a 14-month term at $1,500.',
    ],
    mistake: 'Giving the concession first and hoping they reciprocate. Hope is not a term.',
  },
  {
    id: 'walkaway',
    name: 'Walking away',
    summary: 'End cleanly when the number cannot meet the alternative you would actually take.',
    when: 'Staying costs more than leaving, and you are willing to leave.',
    phrasing: [
      'I am going to decline. I want the work, and I need the number nearer the market.',
      'Please schedule the disconnect. I am switching to the plan I priced.',
    ],
    mistake: 'A theatrical exit you reverse ten minutes later. That teaches them to ignore the next limit you set.',
  },
  {
    id: 'summary',
    name: 'Summarizing to close',
    summary: 'Restate the deal in one or two sentences and name the next step.',
    when: 'The number works. More talk will only blur a yes.',
    phrasing: [
      'So we are at 74, I start on the 2nd, and you send the letter today.',
      '$15,600 out the door, no packages. I will sign that.',
    ],
    mistake: 'Summarizing a number you have not accepted, or sliding a new ask into the recap.',
  },
  {
    id: 'nosplit',
    name: 'Do not split the difference',
    summary: 'Halfway sounds fair and mostly rewards whoever started further from the real number.',
    when: 'They offer to meet in the middle, and the middle is not your number.',
    phrasing: [
      'I do not want to split for its own sake. The number I can defend is 76.',
      'Halfway between the menu price and the car is still a menu price.',
    ],
    mistake: 'Treating the midpoint as fair because it feels polite. Polite is not a pricing method.',
  },
]

const covered = new Set(TACTICS.map((tactic) => tactic.id))
for (const id of TACTIC_IDS) {
  if (!covered.has(id)) throw new Error(`Tactic library is missing ${id}`)
}
