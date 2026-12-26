// Made by Farbod Yekta.
// Negotiation Gym - scenario presets and objection-handling playbook. All organizations are fictional.
import type { Offer, Side } from './model'

export interface ScenarioPreset {
  id: string
  name: string
  role: Side
  roleLabel: string
  counterparty: string
  currency: string
  unit: string
  myReservation: number
  theirReservation: number
  target: number
  anchor: number
  myBatna: string
  theirBatna: string
  interests: string
  issues: string
  offers: Offer[]
  brief: string
}

export const SCENARIOS: ScenarioPreset[] = [
  {
    id: 'salary', name: 'Compensation: new job offer', role: 'seller', roleLabel: 'Candidate (seller of labor)', counterparty: 'Hiring manager / recruiter',
    currency: '$', unit: 'base salary', myReservation: 118000, theirReservation: 138000, target: 134000, anchor: 140000,
    myBatna: 'Current role at $112,000 plus a competing offer at $124,000 base.',
    theirBatna: 'Second-choice candidate at a lower band; a delayed hire costs the team a quarter of delivery.',
    interests: 'Base pay, signing bonus, equity refresh, remote flexibility, title and review timing.',
    issues: 'Base salary; signing bonus; equity; start date; six-month compensation review.',
    offers: [ { party: 'them', amount: 121000, note: 'Initial offer' }, { party: 'me', amount: 139000, note: 'Counter with market data' }, { party: 'them', amount: 127000 }, { party: 'me', amount: 135000 }, { party: 'them', amount: 130000 } ],
    brief: 'You received an offer below your target. You have a competing offer and market data for the role and location.',
  },
  {
    id: 'saas', name: 'SaaS enterprise renewal', role: 'buyer', roleLabel: 'Customer (buyer)', counterparty: 'Vendor account executive',
    currency: '$', unit: 'annual contract value', myReservation: 210000, theirReservation: 168000, target: 175000, anchor: 160000,
    myBatna: 'Migrate to a competing platform: estimated $60,000 migration cost plus three months of overlap.',
    theirBatna: 'Risk of churn at quarter end; the account is a reference customer.',
    interests: 'Price, contract term, usage caps, premium support, price-increase protection.',
    issues: 'Annual price; multi-year term; renewal cap; support tier; payment schedule.',
    offers: [ { party: 'them', amount: 232000, note: 'Renewal quote, +16%' }, { party: 'me', amount: 165000, note: 'Anchor with competitive quote' }, { party: 'them', amount: 214000 }, { party: 'me', amount: 176000 }, { party: 'them', amount: 201000 } ],
    brief: 'The vendor proposes a 16% increase at renewal. You have a competitive quote and a credible migration plan.',
  },
  {
    id: 'vendor', name: 'Vendor contract: manufacturing supply', role: 'buyer', roleLabel: 'Procurement (buyer)', counterparty: 'Supplier sales director',
    currency: '$', unit: 'per unit', myReservation: 46, theirReservation: 38, target: 40, anchor: 37,
    myBatna: 'Incumbent supplier at $45.50 per unit with longer lead times.',
    theirBatna: 'Spare capacity this year; wants a reference in your industry.',
    interests: 'Unit price, volume commitment, lead time, quality guarantees, payment terms.',
    issues: 'Unit price; minimum volume; lead time; defect allowance; net payment days.',
    offers: [ { party: 'them', amount: 49, note: 'List quote' }, { party: 'me', amount: 37.5 }, { party: 'them', amount: 46.5 }, { party: 'me', amount: 39.5 }, { party: 'them', amount: 44.75 } ],
    brief: 'You are sourcing a component for a 3-year supply agreement and can commit volume in exchange for price.',
  },
  {
    id: 'realestate', name: 'Real estate: commercial lease', role: 'buyer', roleLabel: 'Tenant (buyer)', counterparty: 'Landlord / leasing broker',
    currency: '$', unit: 'per sq ft / year', myReservation: 38, theirReservation: 32, target: 33.5, anchor: 31,
    myBatna: 'Renew current space at $36.50 with a tenant improvement allowance.',
    theirBatna: 'Vacancy for 7 months; competing building offering concessions.',
    interests: 'Rent, free-rent period, tenant improvements, term length, expansion options.',
    issues: 'Base rent; free rent months; TI allowance; annual escalations; renewal option.',
    offers: [ { party: 'them', amount: 41, note: 'Asking rent' }, { party: 'me', amount: 31.5 }, { party: 'them', amount: 39 }, { party: 'me', amount: 33 }, { party: 'them', amount: 37.25 } ],
    brief: 'You are negotiating a 10-year lease for 12,000 sq ft. The landlord has had the space vacant for months.',
  },
  {
    id: 'freelance', name: 'Freelance scope and fee', role: 'seller', roleLabel: 'Freelancer (seller)', counterparty: 'Client project lead',
    currency: '$', unit: 'project fee', myReservation: 14000, theirReservation: 22000, target: 20000, anchor: 23000,
    myBatna: 'Two other booked projects at an effective rate of $130/hour.',
    theirBatna: 'Agency quote of $26,000 with a longer timeline.',
    interests: 'Fee, scope boundaries, revision rounds, timeline, payment schedule, usage rights.',
    issues: 'Project fee; deliverables; revision rounds; milestones; payment terms; licensing.',
    offers: [ { party: 'them', amount: 12000, note: 'Client budget' }, { party: 'me', amount: 22500, note: 'Proposal' }, { party: 'them', amount: 15000 }, { party: 'me', amount: 20500 }, { party: 'them', amount: 17000 } ],
    brief: 'A client wants a fixed-fee project and has stated a budget below your minimum. Scope can be adjusted.',
  },
]

export interface Objection {
  id: string
  category: string
  objection: string
  intent: string
  responses: string[]
  avoid: string
  scenarios: string[]
}

export const OBJECTIONS: Objection[] = [
  { id: 'budget', category: 'Price', objection: '"That is above our budget."', intent: 'Test whether you will drop price without changing terms.', responses: ['Ask how the budget was set and what it includes.', 'Explore scope, timing or payment terms that fit the budget.', 'Re-state the value and cost of the problem being solved.'], avoid: 'Dropping price immediately without a trade.', scenarios: ['salary', 'freelance', 'vendor'] },
  { id: 'competitor', category: 'Price', objection: '"A competitor offered a lower price."', intent: 'Use an alternative as leverage.', responses: ['Ask what exactly is included in the competing offer.', 'Compare total cost, risk, service levels and switching costs.', 'Offer to match on specific terms rather than headline price.'], avoid: 'Dismissing the competitor or matching blindly.', scenarios: ['saas', 'vendor', 'freelance'] },
  { id: 'final', category: 'Position', objection: '"This is our final offer."', intent: 'Close the negotiation on their terms.', responses: ['Treat it as a position, not necessarily a fact; ask what would need to change.', 'Propose a trade on another issue.', 'Take a break and revisit your BATNA before responding.'], avoid: 'Accepting under pressure without checking your alternatives.', scenarios: ['salary', 'saas', 'vendor', 'realestate', 'freelance'] },
  { id: 'policy', category: 'Authority', objection: '"Company policy does not allow that."', intent: 'Close off an issue by citing rules.', responses: ['Ask who can approve an exception and what criteria apply.', 'Ask for the policy in writing.', 'Look for equivalent value through other issues.'], avoid: 'Arguing about the policy instead of exploring options.', scenarios: ['salary', 'saas', 'realestate'] },
  { id: 'authority', category: 'Authority', objection: '"I need to check with my manager."', intent: 'May be genuine, or a tactic to delay and extract concessions.', responses: ['Ask what information the manager will need.', 'Offer to join the conversation or provide a written summary.', 'Avoid conceding before the decision maker responds.'], avoid: 'Making concessions to someone who cannot commit.', scenarios: ['salary', 'vendor', 'saas', 'freelance'] },
  { id: 'deadline', category: 'Time', objection: '"We need an answer by Friday."', intent: 'Create time pressure.', responses: ['Ask what drives the deadline and whether it is flexible.', 'Prepare your decision criteria in advance.', 'Trade speed for a concession.'], avoid: 'Rushing past your reservation point.', scenarios: ['saas', 'realestate', 'vendor', 'salary'] },
  { id: 'fairness', category: 'Relationship', objection: '"We have been loyal customers for years."', intent: 'Appeal to relationship to gain concessions.', responses: ['Acknowledge the relationship and separate it from price.', 'Discuss value delivered and future commitments.', 'Offer loyalty benefits that do not erode price permanently.'], avoid: 'Ignoring the relationship or conceding without reciprocity.', scenarios: ['saas', 'vendor'] },
  { id: 'split', category: 'Position', objection: '"Let\'s just split the difference."', intent: 'Move to the midpoint of current offers, which depends on anchors.', responses: ['Check where the midpoint falls relative to your target.', 'Propose a split only if it meets your criteria.', 'Counter with a principled benchmark.'], avoid: 'Agreeing because it sounds fair.', scenarios: ['salary', 'saas', 'vendor', 'realestate', 'freelance'] },
  { id: 'scope', category: 'Scope', objection: '"Can you also include this extra deliverable?"', intent: 'Expand scope without changing price.', responses: ['Price the additional scope separately.', 'Offer to swap an existing deliverable.', 'Document scope changes in writing.'], avoid: 'Absorbing scope creep silently.', scenarios: ['freelance', 'vendor', 'saas'] },
  { id: 'market', category: 'Justification', objection: '"Market rates have gone up, so the price increased."', intent: 'Justify an increase with a general claim.', responses: ['Ask for the data behind the increase.', 'Compare with independent benchmarks.', 'Negotiate caps on future increases.'], avoid: 'Accepting unsupported claims.', scenarios: ['saas', 'realestate', 'vendor'] },
  { id: 'experience', category: 'Justification', objection: '"You do not have enough experience for that level."', intent: 'Lower compensation by questioning qualifications.', responses: ['Point to specific, relevant results.', 'Ask what evidence would support the level.', 'Discuss a review milestone tied to outcomes.'], avoid: 'Becoming defensive or apologetic.', scenarios: ['salary', 'freelance'] },
  { id: 'precedent', category: 'Justification', objection: '"If we do this for you, we have to do it for everyone."', intent: 'Resist an exception by citing precedent.', responses: ['Explain what makes your situation different.', 'Propose a structure that is tied to measurable commitments.', 'Keep the exception confidential if appropriate.'], avoid: 'Accepting the premise without discussion.', scenarios: ['salary', 'saas', 'realestate'] },
  { id: 'silence', category: 'Tactics', objection: 'The counterparty goes silent after your offer.', intent: 'Use discomfort to prompt a concession.', responses: ['Stay silent and wait.', 'Ask an open question such as "How does that compare with what you expected?"', 'Do not bid against yourself.'], avoid: 'Filling the silence with a concession.', scenarios: ['salary', 'saas', 'vendor', 'realestate', 'freelance'] },
  { id: 'nibbling', category: 'Tactics', objection: '"One more thing before we sign..."', intent: 'Extract a small concession after agreement.', responses: ['Ask for something in return.', 'Refer back to the agreed terms.', 'Document the final agreement promptly.'], avoid: 'Giving away value at the end to be agreeable.', scenarios: ['vendor', 'realestate', 'freelance', 'saas'] },
  { id: 'goodcop', category: 'Tactics', objection: '"I want to help you, but my finance team will not approve it."', intent: 'Use a third party to resist.', responses: ['Ask what the finance team needs to see.', 'Offer data that supports approval.', 'Request direct contact with the decision maker.'], avoid: 'Negotiating against an absent party without information.', scenarios: ['saas', 'vendor', 'salary'] },
  { id: 'walkaway', category: 'Tactics', objection: '"We can always go elsewhere."', intent: 'Signal a strong BATNA.', responses: ['Calmly acknowledge their alternatives.', 'Ask what matters most beyond price.', 'Know and, if useful, signal your own BATNA.'], avoid: 'Showing desperation or making threats.', scenarios: ['salary', 'saas', 'vendor', 'realestate', 'freelance'] },
]

export const FREE_SCENARIOS = ['salary']
export const FREE_OBJECTIONS = 6
