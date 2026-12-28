export interface Stage {
  id: string
  title: string
  /** Short label for the stage pills. */
  short: string
  body: string
}

export interface Role {
  id: string
  title: string
  company: string
  location: string
  period: string
  summary: string
  details: string[]
  tools: string[]
}

export interface SkillGroup {
  id: string
  title: string
  skills: string[]
}

export interface Study {
  id: string
  title: string
  place: string
  period: string
}

export const profile = {
  name: 'Henri-John Plaatjies',
  title: 'Senior QA Engineer',
  company: 'Entrostat',
  location: 'Cape Town, South Africa',
  email: 'henriplaatjies@gmail.com',
  phone: '+27 82 389 1647',
  linkedin: 'https://linkedin.com/in/henri-john-plaatjies',
  github: 'https://github.com/HenriJohn',
  headline: 'I test software end to end, from the first requirement to live in production.',
  intro:
    'Senior QA Engineer at Entrostat in Cape Town. I cover manual, automation and API testing, own QA sign-off, and lead a tester who works with me.',
  summary:
    'Senior QA Engineer who owns the full QA life cycle: BRS review, test creation, execution, evidence collection, sign-off and post-deployment verification. I test manually, through automation and at API level, and I question how each feature affects the larger system and whether it makes sense to the person using it. I also train users, handle business-as-usual queries and lead a QA engineer who assists with this work.',
  facts: ['Testing since 2019', 'ISTQB certified', 'Fintech, retail and e-commerce'],
} as const

export const stages: Stage[] = [
  {
    id: 'brs',
    title: 'BRS review',
    short: 'BRS',
    body: 'I read the business requirements before anything is built. I ask how the feature affects the larger system, and whether it will make sense to the person using it.',
  },
  {
    id: 'tests',
    title: 'Test creation',
    short: 'Tests',
    body: 'Requirements become test cases: manual scenarios, automated checks and API tests, each one traceable to the requirement it proves.',
  },
  {
    id: 'execution',
    title: 'Execution',
    short: 'Run',
    body: 'I run all of it. Manual passes through the product, automated UI suites, and API tests against the services underneath.',
  },
  {
    id: 'evidence',
    title: 'Evidence collection',
    short: 'Evidence',
    body: 'Every result is backed by screenshots, logs and API responses, so anyone can see what was tested and what happened.',
  },
  {
    id: 'signoff',
    title: 'QA sign-off',
    short: 'Sign-off',
    body: 'I own the sign-off. A release goes ahead when the evidence says it is ready.',
  },
  {
    id: 'pdv',
    title: 'Post-deployment verification',
    short: 'Live check',
    body: 'After the release I check production myself, to confirm that what was signed off is what went live.',
  },
  {
    id: 'support',
    title: 'Training and BAU support',
    short: 'Support',
    body: 'I train the people who will use the feature, and I pick up their business-as-usual queries once it is live.',
  },
]

export const closingQuote = {
  line: 'Real ones test before prod.',
  punch: 'Then they check prod anyway.',
} as const

export const roles: Role[] = [
  {
    id: 'entrostat',
    title: 'Senior QA Engineer',
    company: 'Entrostat',
    location: 'Cape Town',
    period: 'Jan 2026 to now',
    summary:
      'Full end-to-end QA across the whole life cycle, from the business requirements to production, with a QA engineer working under me.',
    details: [
      'Test features manually, through automation and at API level.',
      'Review each BRS and question how the feature affects the larger system and whether it makes sense to the end user.',
      'Create the tests, execute them and collect the evidence for every release.',
      'Handle QA sign-off, then verify the release in production after deployment.',
      'Train users on new features and handle business-as-usual queries.',
      'Lead a QA engineer who assists with these responsibilities.',
    ],
    tools: [],
  },
  {
    id: 'payfast',
    title: 'Senior QA Engineer, PayFast',
    company: 'Scrums.com at Network International',
    location: 'Cape Town',
    period: 'Aug 2024 to Dec 2025',
    summary:
      'Manual, automation, API and GraphQL testing for the PayFast and PayGate payment gateways.',
    details: [
      'Built Playwright automation for UI and API testing, run in Docker for consistent results.',
      'Set up triggered and scheduled GitLab CI/CD pipelines for the test suites.',
      'Automated the Merchant Dashboard: login, navigation and transactions, validated against the Admin Dashboard and the database.',
      'Built an end-to-end merchant onboarding suite covering registration, email confirmation and first transaction, validated across both dashboards and Zoho CRM.',
      'Automated the PayFast Merchant APIs with Postman and Newman for regression coverage.',
      'Led the setup of mobile test automation for App Inlet and trained the QA testers on it.',
    ],
    tools: ['Playwright', 'Robot Framework', 'Appium', 'Docker', 'GitLab CI/CD', 'Postman', 'Newman', 'GraphQL (Apollo)', 'SQL'],
  },
  {
    id: 'clicks',
    title: 'Test Automation Engineer',
    company: 'Tata Consultancy Services at Clicks Group',
    location: 'Cape Town',
    period: 'Feb 2021 to Jul 2024',
    summary:
      'Functional, integration and API testing across the Clicks e-commerce site, pharmacy system and retail back office.',
    details: [
      'Built automation frameworks from the ground up for the e-commerce website, the pharmacy dispensing system and the merchandise management system.',
      'Started in Java with Cucumber, then migrated to Robot Framework so the suites were easier to scale and maintain.',
      'Ran the suites from Jenkins pipelines on dedicated virtual machines.',
      'Cut regression testing time by 60% through automation coverage.',
      'Tested SOAP APIs and integrations with Postman across loyalty, FlexiCare, Pegasus and SharePoint.',
      'Mentored interns and introduced automation practices at Clicks Group.',
    ],
    tools: ['Java', 'Selenium WebDriver', 'Cucumber', 'Robot Framework', 'Appium', 'Jenkins', 'Postman', 'SOAP', 'SQL'],
  },
  {
    id: 'gamesmart',
    title: 'QA Tester, intern',
    company: 'GameSmart',
    location: 'Gauteng',
    period: '2019 to 2020',
    summary: 'Hardware and software testing for casino gaming systems.',
    details: [
      'Installed player tracking units into slot machines and tested them against the gaming management system.',
      'Worked with the technical teams to find and resolve system issues.',
    ],
    tools: ['Hardware testing', 'System integration testing'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'lifecycle',
    title: 'QA life cycle',
    skills: [
      'BRS review',
      'Test planning',
      'Test case design',
      'Manual testing',
      'Regression testing',
      'Evidence collection',
      'QA sign-off',
      'Post-deployment verification',
      'Defect management',
      'User training',
      'Mentoring',
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    skills: ['Playwright', 'Robot Framework', 'Selenium WebDriver', 'Appium', 'Cypress', 'Cucumber'],
  },
  {
    id: 'api',
    title: 'API and performance',
    skills: ['Postman', 'Newman', 'REST', 'SOAP', 'GraphQL (Apollo)', 'JMeter', 'K6'],
  },
  {
    id: 'code',
    title: 'Languages and data',
    skills: ['TypeScript', 'JavaScript', 'Java', 'Python', 'SQL', 'C# .NET', 'PostgreSQL', 'MySQL', 'SQL Server'],
  },
  {
    id: 'delivery',
    title: 'CI/CD',
    skills: ['GitLab CI/CD', 'GitHub Actions', 'Jenkins', 'Docker', 'Git', 'Linux'],
  },
]

export const studies: Study[] = [
  { id: 'istqb', title: 'ISTQB Certified Tester, Foundation Level', place: 'ISTQB', period: '2022' },
  { id: 'itcp', title: 'ITCP Diploma in Computer Programming', place: 'Centurion Academy', period: '2019 to 2020' },
  { id: 'matric', title: 'Matric', place: 'Eldoraigne High School', period: '2016' },
]

export const cvFile = { path: 'cv.pdf', name: 'Henri-John_Plaatjies_CV.pdf' } as const
