export interface Service {
  slug: string;
  name: string;
  description: string;
  problem: string;
  process: string[];
}

export const services: Service[] = [
  {
    slug: 'investment-planning',
    name: 'Investment Planning',
    description: 'Understand investment concepts, risk, time horizons and the questions to ask before making decisions.',
    problem: 'People often need a clearer understanding of how risk, liquidity, time horizon and uncertainty relate to their goals.',
    process: [
      'Identify the goal and the time horizon you have in mind',
      'Understand the difference between major asset classes and common risks',
      'List the questions that need answers before any investment decision',
      'Seek appropriately authorised advice before acting on a personal recommendation',
    ],
  },
  {
    slug: 'mutual-fund-planning',
    name: 'Mutual Fund Education',
    description: 'Learn how mutual funds, scheme categories, costs and SIPs work.',
    problem: 'Fund names and past returns alone do not explain a scheme’s risks, costs or suitability.',
    process: [
      'Understand the basic structure of mutual funds',
      'Learn how equity, debt and hybrid categories differ',
      'Review common terms such as NAV, expense ratio and SIP',
      'Verify scheme information and consult an appropriately registered professional before investing',
    ],
  },
  {
    slug: 'retirement-planning',
    name: 'Retirement Planning',
    description: 'Explore retirement goals, inflation assumptions and savings concepts.',
    problem: 'Long time horizons and inflation can make future expenses difficult to estimate.',
    process: [
      'List the lifestyle goals and approximate retirement timeline',
      'Understand how inflation changes future purchasing power',
      'Explore hypothetical savings scenarios with clearly stated assumptions',
      'Review personal decisions with a qualified professional',
    ],
  },
  {
    slug: 'insurance-planning',
    name: 'Insurance Education',
    description: 'Understand common life, health and general insurance concepts.',
    problem: 'Policy wording, exclusions, waiting periods and limits can be difficult to compare.',
    process: [
      'Identify the types of risks people commonly insure against',
      'Understand terms such as sum insured, exclusions and waiting periods',
      'Prepare questions to ask an authorised insurance professional',
      'Read the insurer’s official policy documents before making a purchase',
    ],
  },
  {
    slug: 'tax-planning',
    name: 'Tax Planning Education',
    description: 'Explore general tax concepts, common deductions and the importance of planning ahead.',
    problem: 'Last-minute tax decisions can overlook eligibility, lock-ins and how a choice fits broader goals.',
    process: [
      'Identify the tax year and the questions you need to resolve',
      'Understand general concepts and commonly used terms',
      'Prepare records and questions for a qualified tax professional',
      'Verify current rules with official sources before acting',
    ],
  },
  {
    slug: 'estate-planning',
    name: 'Estate Planning Awareness',
    description: 'Understand nominations, wills and the importance of documenting your wishes.',
    problem: 'People may not know how nominations, ownership and succession documents interact.',
    process: [
      'Make a high-level list of the topics and assets to review',
      'Understand the difference between nomination and succession',
      'Prepare questions for a qualified legal professional',
      'Have legal documents drafted or reviewed by an appropriately qualified professional',
    ],
  },
  {
    slug: 'wealth-management',
    name: 'Wealth Management Concepts',
    description: 'Explore how saving, risk, protection, costs and long-term goals connect.',
    problem: 'Financial decisions can become fragmented when each product or goal is considered in isolation.',
    process: [
      'List the financial topics and goals you want to understand',
      'Learn how risk, liquidity, costs and time horizon interact',
      'Identify where specialist or regulated advice may be required',
      'Verify credentials and engagement terms before appointing a professional',
    ],
  },
  {
    slug: 'goal-planning',
    name: 'Goal Planning',
    description: 'Turn broad financial goals into questions, timelines and illustrative estimates.',
    problem: 'A goal is easier to evaluate when its timing, approximate cost and assumptions are visible.',
    process: [
      'Describe the goal and when you may need the money',
      'Estimate a future cost using an explicitly stated inflation assumption',
      'Explore hypothetical scenarios with a calculator',
      'Review any investment or product decision with an authorised professional',
    ],
  },
];
