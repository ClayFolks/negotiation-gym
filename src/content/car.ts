import { formatMoney } from '../format'
import type { ScenarioPack } from './build'

const otd = 18400

export const carPack: ScenarioPack = {
  id: 'car',
  title: 'The finance office',
  kicker: 'Used car',
  blurb: 'The car was the reason you came. The menu makes the out-the-door price $18,400.',
  stake: 'About $3,900 in price and add-ons',
  minutes: 6,
  counterpart: { name: 'Vince Salazar', role: 'Finance manager, Redline Motors' },
  setting:
    'You are in the finance office. The car is the one you test-drove. Vince has a menu: warranty, nitrogen, VIN etch, fabric protection. You can pay with your own bank or cash, and you can leave. The people and prices in this room are fictional.',
  want: 'Buy the car, not the menu, and know the out-the-door number before you sign.',
  opening: otd,
  direction: 'lower',
  table: { fold: 0, low: 1200, mid: 2800, high: 3900 },
  openingLabel: '$18,400 out the door',
  wonNoun: 'off the out-the-door price',
  finish: (gain) => `${formatMoney(otd - gain)} out the door`,
  won: (gain) => gain,
  lines: {
    open: 'Out the door with our protection package you are at $18,400. That is the warranty, nitrogen, etch, and fabric, bundled so you are covered.',
    band: 'Fourteen-five is below what I can write. With a shorter warranty I could be at $17,200.',
    grid: 'The menu is standard. Every buyer gets the same package. The price is $18,400.',
    pause: 'Take the night. The car might be here tomorrow. I am not holding it without a deposit.',
    data: 'If you skip the packages, the car itself is $15,600 out the door, taxes and fees included.',
    fills: 'What if I clean it up to $15,600 with no warranty and no nitrogen, and we stop?',
    flinch: 'I can knock the packages down and land at $17,200. That is a real concession.',
    room: 'The desk already approved $18,400. I can rewrite the menu if you are ready to decide today.',
    exception: 'Between us, the packages are optional. Without them I can write $15,600.',
    bundle: 'If the car price is the car price, which of these do you actually want? The warranty, the nitrogen, any of it?',
    pressure: 'So are we buying a car today or not?',
    peak: 'All right. $14,500 out the door. No warranty, no nitrogen, no etch, no fabric. You are buying the car. That is as far as I will go.',
  },
  endings: {
    best: {
      title: 'Car only',
      line: 'I will print $14,500 out the door. No packages. Read it before you sign.',
      lesson: 'You priced the car alone, refused the menu, and made him say the out-the-door number.',
    },
    solid: {
      title: 'Packages off',
      line: 'Then it is $15,600 out the door, car only. I am pulling the menu off the contract.',
      lesson: 'You got the add-ons off the deal. The last cut was still there if you held the number you walked in with.',
    },
    thin: {
      title: 'A cheaper menu',
      line: 'Fine. $17,200 with the shorter warranty. The nitrogen stays. Let us sign.',
      lesson: 'A discount on the menu is still the menu. You bought products you did not come in for.',
    },
    fold: {
      title: 'Full menu',
      line: 'Great choice. $18,400 out the door, all four protections. Initial here, and here.',
      lesson: 'The package is where the desk makes its money. "You are covered" is not the same as a price you chose.',
    },
    walk: {
      title: 'You left the office',
      line: 'No problem. If you want the car later, ask for the out-the-door number on the car alone.',
      lesson: 'Walking is clean when the menu will not come off. You can buy a car somewhere that will price the car.',
    },
    blow: {
      title: 'Desk closed',
      line: 'Then we are not doing business. I will have someone walk you back to your car.',
      lesson: 'Calling him a crook ends the sale and teaches you nothing about the next desk. Decline the products.',
    },
  },
  choices: {
    'open-anchor': {
      text: 'I want the car. Out the door, with none of those packages, I am at $14,500.',
      coach: 'You anchored on the car alone. The menu is a second sale, and you refused to start there.',
    },
    'open-ask': {
      text: 'Which of these lines are optional, and what is the out-the-door price with none of them?',
      coach: 'A what-question separates the car from the products. "Why is this so high?" invites a speech about protection.',
    },
    'open-time': {
      text: 'I am not signing a menu tonight. I will come back tomorrow with a number for the car alone.',
      coach: 'A dated pause beats initialing four products because the office is cold and the pen is out.',
    },
    'open-yes': {
      text: 'If that is the covered price, I will sign $18,400.',
      coach: 'Covered is a feeling. You just bought four products you had not priced.',
    },
    'band-market': {
      text: 'I did not come in for a shorter warranty. I want $15,600 or better, out the door, car only.',
      coach: 'You put the car-only number back on the desk. A cheaper warranty is still a warranty you did not ask for.',
    },
    'band-silence': {
      text: 'Stay quiet after $17,200.',
      coach: 'Seventeen-two was a discount on the menu. Silence asks him to price the car instead.',
    },
    'band-flinch': {
      text: '$17,200 would be a hard yes. I am here for the car, not a shorter menu.',
      coach: 'A calm flinch says the first concession is still the wrong product. Then wait.',
    },
    'band-take': {
      text: 'If you can do $17,200, I will sign the shorter warranty.',
      coach: 'You closed on a discounted menu. The products were the negotiation, and you kept them.',
    },
    'grid-label': {
      text: 'It sounds like the menu is standard, and you can still write the car without it.',
      coach: 'You labeled the script without calling him a thief. Optional products stay optional when you say so.',
    },
    'grid-mirror': {
      text: 'Every buyer gets the same package.',
      coach: 'Mirroring the standard-package line asks for the buyers who decline it.',
    },
    'grid-yes': {
      text: 'Then I will take the standard package at $18,400.',
      coach: 'Standard means offered, not required. You just required it of yourself.',
    },
    'pause-market': {
      text: 'I came back for the car only. I want an out-the-door number at $15,600 or lower, no packages.',
      coach: 'You used the night to separate the car from the menu. Come back with that sentence, not a new mood.',
    },
    'pause-bundle': {
      text: 'If the car price stays, I am not taking nitrogen, etch, or fabric. Price only the warranty, in writing.',
      coach: 'When the car will not move, bundle by deleting products. Each line you decline is money.',
    },
    'pause-yes': {
      text: 'I slept on it. I will sign the $18,400 package.',
      coach: 'You spent the night and bought the same menu.',
    },
    'data-trade': {
      text: 'I will decide today, from my own bank, if the out-the-door number is $14,500 with no packages.',
      coach: 'You traded a decision today for the car-only price. You did not trade it for a loan you have not read.',
    },
    'data-split': {
      text: 'Let us split the menu and the car. Call it $17,200.',
      coach: 'Halfway between the menu and the car is still a menu price. Do not split products you do not want.',
    },
    'data-yes': {
      text: '$15,600 out the door, no packages. I will sign that.',
      coach: 'You got the add-ons off and closed. Holding for the number you walked in with was still open.',
    },
    'fills-hold': {
      text: '$15,600 with the menu gone is real. I can sign today at $14,500, car only.',
      coach: 'You acknowledged the move and restated the anchor. The first car-only price is not always the last.',
    },
    'fills-yes': {
      text: 'Yes. $15,600, no warranty, no nitrogen. Print it.',
      coach: 'You closed a clean car-only deal. The last cut was still unspoken.',
    },
    'fills-batna': {
      text: 'I can buy this car. I can also leave and buy one where the desk prices the car alone. $15,600 is not my last word.',
      coach: 'Your alternative is another car at a clear price, not a story about a cousin in the business.',
    },
    'flinch-push': {
      text: 'Thank you for moving. I still want the car only, out the door at $14,500. I am not financing the menu.',
      coach: 'You thanked him for the cut and refused the products. Gratitude is not a signature.',
    },
    'flinch-yes': {
      text: '$17,200 is fine. I will take the shorter warranty.',
      coach: 'You bought a discount and a product. The visit was about the car.',
    },
    'flinch-insult': {
      text: '$17,200 is a scam and you know it.',
      coach: 'An insult ends the sale. Decline the nitrogen, the etch, and the fabric. Keep the person.',
    },
    'room-trade': {
      text: 'I will decide today. The number is $14,500 out the door, no packages, and I will pay through my own bank.',
      coach: 'You traded speed for a car-only price. You did not agree to a loan you have not compared.',
    },
    'room-bundle': {
      text: 'I will sign today at $15,600 if every package is off the contract and the out-the-door figure is on the first page.',
      coach: 'You bundled a yes today with a contract you can read. The figure belongs on page one.',
    },
    'room-yes': {
      text: 'I will sign the $18,400 the desk approved.',
      coach: 'He offered to rewrite the menu and you bought the original.',
    },
    'exception-ask': {
      text: 'What does the contract look like at $14,500 with every package removed?',
      coach: 'What asks for a printable number. A speech about protection is not an out-the-door price.',
    },
    'exception-yes': {
      text: 'Then write $15,600, car only. I will read it and sign.',
      coach: 'You took the car-only exception. Asking him to print your anchor was still available.',
    },
    'exception-batna': {
      text: '$15,600 without packages is closer. I will buy a car today somewhere that will do $14,500 for the car alone.',
      coach: 'Leave only if you would. A bluff about another lot fails when he offers to match a number you invented.',
    },
    'bundle-mid': {
      text: '$15,600 out the door, no packages, figure on the first page. I will sign that today.',
      coach: 'A specific car-only bundle is easier to print than "take something off."',
    },
    'bundle-high': {
      text: 'The only package I want is the car at $14,500 out the door. No warranty, no nitrogen, no etch, no fabric.',
      coach: 'You named every product you are declining. Vague "no extras" leaves a line for him to keep.',
    },
    'bundle-yes': {
      text: 'Leave the packages. I will sign $18,400.',
      coach: 'You asked what was optional and then bought all of it.',
    },
    'pressure-return': {
      text: 'We are buying the car today if it is $14,500 out the door with the menu gone.',
      coach: 'You answered "today or not?" with a condition. Today is the trade, not a reason to take the menu.',
    },
    'pressure-walk': {
      text: 'Not at this menu. I am going to pass and buy a car I can price without the packages.',
      coach: 'Walking is clean when the menu will not come off. You do not owe the office a signature for the test drive.',
    },
    'pressure-yes': {
      text: 'Yes, today. I will sign the $18,400.',
      coach: 'You let "today" do the work the menu could not. Speed is not a reason to buy nitrogen.',
    },
    'peak-sign': {
      text: 'Print $14,500 out the door, no packages. I will read the first page and sign if that is the number.',
      coach: 'You restated the price and the missing products, and you kept the right to read before you sign.',
    },
    'peak-ease': {
      text: 'Could we do $15,600 so the desk does not have to redo the whole deal?',
      coach: 'You had $14,500 and gave $1,100 back so the paperwork would feel easier.',
    },
  },
}
