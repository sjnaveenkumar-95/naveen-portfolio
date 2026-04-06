export type ContactLink = {
  href: string
  label: string
}

export type Metric = {
  label: string
  value: string
  note: string
}

export type Experience = {
  role: string
  company: string
  client?: string
  period: string
  location: string
  stack: string[]
  highlights: string[]
}

export type ExpertiseGroup = {
  title: string
  items: string[]
}

export type Win = {
  title: string
  detail: string
}

export type WritingLink = {
  title: string
  href: string
  description: string
}

export const portfolio = {
  name: 'Naveen Kumar',
  role: 'Staff Engineer for mobile platforms, frontend systems, and AI-assisted delivery',
  tagline:
    'I build cross-platform products that move from architecture to release with strong testing, automation, and delivery discipline.',
  location: 'Chennai, India',
  phone: '+91 8903877274',
  email: 'sjnaveenkumar@gmail.com',
  website: 'https://www.sjnaveenkumar.in',
  resumeDownload: '/Naveen-Kumar-Resume.pdf',
  availability:
    'Open to senior engineering, staff, and platform-focused roles across mobile, web, and AI workflow teams.',
  heroBlurb:
    'Over 10 years across Flutter, Angular, native Android, and delivery tooling, with hands-on leadership through Altimetrik, Trimble Transportation, Nokia Networks, and Tesark.',
  metrics: [
    {
      label: 'Experience',
      value: '10 Years',
      note: 'Shipping mobile and frontend products end to end.',
    },
    {
      label: 'Current Scope',
      value: 'Altimetrik (client: Samsung)',
      note: 'Staff Engineer across ShopApp modules, automation, and release pipelines.',
    },
    {
      label: 'Core Strength',
      value: 'Flutter + Angular + Native',
      note: 'Comfortable across product UI, architecture, and app release engineering.',
    },
    {
      label: 'Delivery Style',
      value: 'Testing + CI/CD + AI',
      note: 'TDD, automated checks, GitHub Actions, and GenAI-assisted workflows.',
    },
  ] satisfies Metric[],
  about: [
    'My work sits at the point where product engineering, platform thinking, and delivery operations meet. I am most effective when the problem requires both implementation depth and the ability to simplify the path from idea to shipped software.',
    'The resume source shows a through-line from native Android into hybrid and Flutter systems, with recurring ownership of architecture, migration work, automation, mentoring, and release quality. That is the story this portfolio foregrounds instead of presenting a flat list of bullet points.',
  ],
  expertise: [
    {
      title: 'Mobile Platforms',
      items: [
        'Flutter',
        'Dart',
        'Android',
        'Java',
        'Kotlin',
        'Swift',
        'Riverpod',
        'BLoC',
        'MVVM',
      ],
    },
    {
      title: 'Frontend Engineering',
      items: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS',
        'Ionic',
        'Cordova',
        'Capacitor',
      ],
    },
    {
      title: 'Delivery And Cloud',
      items: [
        'CI/CD',
        'GitHub Actions',
        'GitLab',
        'Bitbucket',
        'TeamCity',
        'Docker',
        'AWS EC2',
        'Lambda',
        'ECS',
        'ECR',
        'GCP',
      ],
    },
    {
      title: 'Quality And AI Workflows',
      items: [
        'TDD',
        'BDD',
        'Unit Testing',
        'Widget Testing',
        'Integration Testing',
        'Automation',
        'Python',
        'GenAI test authoring',
        'Agentic workflows',
      ],
    },
  ] satisfies ExpertiseGroup[],
  experiences: [
    {
      role: 'Staff Engineer - Product and Platform Engineering',
      company: 'Altimetrik',
      client: 'Samsung',
      period: 'Nov 2023 - Present',
      location: 'Chennai, IN',
      stack: ['Flutter', 'Dart', 'Java', 'Kotlin', 'Swift', 'CI/CD'],
      highlights: [
        'Owns module delivery for Samsung ShopApp from requirements through release, testing, and deployment.',
        'Uses BLoC and Riverpod to keep app architecture scalable and maintainable.',
        'Built Python automation to remove repetitive engineering work and speed up team delivery.',
        'Established and improved CI/CD with GitHub Actions, automated tests, and store-ready release flows.',
        'Recognized with the Customer Champion award and now applies GenAI and agentic workflows to testing.',
      ],
    },
    {
      role: 'Senior Software Engineer',
      company: 'Trimble Transportation',
      period: 'June 2021 - Nov 2023',
      location: 'Chennai, IN',
      stack: [
        'Ionic',
        'Angular',
        'TypeScript',
        'Flutter',
        'Dart',
        'Java',
        'Cordova',
        'Swift',
      ],
      highlights: [
        'Led feature analysis, design, and delivery for mobile products with a focus on maintainability.',
        'Introduced NgRx-based caching to improve responsiveness in Angular applications.',
        'Modernized on-premise applications into cloud-oriented systems.',
        'Integrated Karma and Jasmine into CI for stronger regression coverage.',
        'Led migration of order management and truck tracking applications to Flutter with MVVM, Riverpod, and automated test pipelines.',
      ],
    },
    {
      role: 'Technical Lead',
      company: 'Nokia Networks',
      period: 'Nov 2017 - June 2021',
      location: 'Chennai, IN',
      stack: ['Ionic', 'Angular', 'TypeScript', 'Java', 'Cordova', 'Capacitor', 'Swift'],
      highlights: [
        'Served as a lead contributor for the Nokia WiFi Hybrid mobile application.',
        'Orchestrated an architectural redesign that delivered ahead of schedule.',
        'Built CI/CD flows for automated testing and app-store deployment.',
        'Created a hardware simulation application that cut testing cost by more than 2000 EUR.',
        'Promoted from Senior Engineer to Technical Lead within a year.',
      ],
    },
    {
      role: 'Android Developer',
      company: 'Tesark Technologies',
      period: 'July 2016 - Nov 2017',
      location: 'Chennai, IN',
      stack: ['Java', 'Kotlin', 'Swift', 'Android IoT'],
      highlights: [
        'Built native Android applications in Java and Kotlin.',
        'Earned a leadership promotion while driving an IoT initiative of business importance.',
      ],
    },
  ] satisfies Experience[],
  wins: [
    {
      title: 'Awarded for customer impact',
      detail:
        'Received the Customer Champion award at Altimetrik for delivery quality and product contribution.',
    },
    {
      title: 'Migration and modernization lead',
      detail:
        'Drove complex migrations from legacy mobile stacks to Flutter and cloud-ready systems.',
    },
    {
      title: 'Testing and release systems builder',
      detail:
        'Repeatedly set up CI/CD pipelines, automated test coverage, and app-store delivery paths.',
    },
    {
      title: 'Cost-saving engineering mindset',
      detail:
        'Built simulation tooling at Nokia that reduced hardware testing costs by more than 2000 EUR.',
    },
  ] satisfies Win[],
  writing: [
    {
      title: 'How to write a generic HTTP Module in Angular/Typescript',
      href: 'https://medium.com/@sjnaveenkumar',
      description:
        'A Medium article highlighted in the resume, showing an interest in reusable frontend engineering patterns.',
    },
  ] satisfies WritingLink[],
  contactLinks: [
    {
      href: 'mailto:sjnaveenkumar@gmail.com',
      label: 'sjnaveenkumar@gmail.com',
    },
    {
      href: 'tel:+918903877274',
      label: '+91 8903877274',
    },
    {
      href: 'https://www.linkedin.com/in/sjnaveenkumar/',
      label: 'LinkedIn',
    },
    {
      href: 'https://medium.com/@sjnaveenkumar',
      label: 'Medium',
    },
  ] satisfies ContactLink[],
} as const
