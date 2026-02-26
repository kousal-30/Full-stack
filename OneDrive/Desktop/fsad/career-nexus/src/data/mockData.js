// Mock Data for Career Fair Platform

export const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@careernnexus.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  },
  {
    id: 2,
    name: 'John Smith',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    resume: null,
    applications: []
  }
];

export const careerFairs = [
  {
    id: 1,
    title: 'Tech Career Expo 2026',
    description: 'Connect with top tech companies looking for talent. Software engineers, data scientists, and product managers welcome!',
    date: '2026-03-15',
    time: '10:00 AM - 6:00 PM',
    location: 'Virtual Event',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    companies: [1, 2, 3, 4],
    registered: 450,
    status: 'upcoming',
    schedule: [
      { time: '10:00 AM', event: 'Opening Ceremony', speaker: 'Dr. Sarah Johnson' },
      { time: '11:00 AM', event: 'Resume Writing Workshop', speaker: 'Career Services' },
      { time: '12:00 PM', event: 'Company Presentations', speaker: 'Multiple Companies' },
      { time: '2:00 PM', event: 'Networking Session', speaker: 'All Attendees' },
      { time: '4:00 PM', event: 'Live Q&A with Recruiters', speaker: 'Panel' }
    ]
  },
  {
    id: 2,
    title: 'Finance & Banking Fair',
    description: 'Explore career opportunities in finance, banking, and investment sectors. Meet with leading financial institutions.',
    date: '2026-03-22',
    time: '9:00 AM - 5:00 PM',
    location: 'Virtual Event',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
    companies: [5, 6, 7],
    registered: 280,
    status: 'upcoming',
    schedule: [
      { time: '9:00 AM', event: 'Welcome & Keynote', speaker: 'Michael Chen' },
      { time: '10:30 AM', event: 'Investment Banking Panel', speaker: 'Industry Experts' },
      { time: '1:00 PM', event: 'FinTech Innovation Talk', speaker: 'Startup Founders' },
      { time: '3:00 PM', event: '1-on-1 Sessions', speaker: 'Company Recruiters' }
    ]
  },
  {
    id: 3,
    title: 'Healthcare & Biotech Careers',
    description: 'Discover opportunities in healthcare, pharmaceutical, and biotechnology companies.',
    date: '2026-04-05',
    time: '11:00 AM - 7:00 PM',
    location: 'Virtual Event',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    companies: [8, 9, 10],
    registered: 320,
    status: 'upcoming',
    schedule: [
      { time: '11:00 AM', event: 'Industry Overview', speaker: 'Dr. Emily Ross' },
      { time: '1:00 PM', event: 'Research Opportunities', speaker: 'Lab Directors' },
      { time: '3:00 PM', event: 'Clinical Trials Discussion', speaker: 'Pharma Companies' },
      { time: '5:00 PM', event: 'Career Pathways', speaker: 'Healthcare Leaders' }
    ]
  }
];

export const companies = [
  {
    id: 1,
    name: 'TechCorp Solutions',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=TechCorp',
    industry: 'Technology',
    size: '1000-5000',
    description: 'TechCorp Solutions is a global leader in enterprise software and cloud computing. We build innovative solutions that power businesses worldwide.',
    openPositions: [
      { id: 1, title: 'Senior Software Engineer', type: 'Full-time', location: 'Remote', applicants: 45 },
      { id: 2, title: 'Product Manager', type: 'Full-time', location: 'New York', applicants: 32 },
      { id: 3, title: 'Data Scientist', type: 'Full-time', location: 'San Francisco', applicants: 28 }
    ],
    about: 'Founded in 2010, TechCorp has grown to over 3000 employees across 15 countries. We are committed to fostering innovation and diversity in tech.',
    benefits: ['Health Insurance', '401k Match', 'Remote Work', 'Stock Options', 'Unlimited PTO'],
    chatEnabled: true,
    boothNumber: 'A1'
  },
  {
    id: 2,
    name: 'InnovateLabs',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=InnovateLabs',
    industry: 'Technology',
    size: '500-1000',
    description: 'InnovateLabs is a cutting-edge AI and machine learning company developing next-generation intelligent systems.',
    openPositions: [
      { id: 4, title: 'ML Engineer', type: 'Full-time', location: 'Remote', applicants: 56 },
      { id: 5, title: 'Frontend Developer', type: 'Full-time', location: 'Austin', applicants: 23 }
    ],
    about: 'At InnovateLabs, we believe in pushing the boundaries of what AI can achieve. Our team of researchers and engineers work on groundbreaking projects.',
    benefits: ['Competitive Salary', 'Learning Budget', 'Flexible Hours', 'Team Events'],
    chatEnabled: true,
    boothNumber: 'A2'
  },
  {
    id: 3,
    name: 'DataStream Inc',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=DataStream',
    industry: 'Data Analytics',
    size: '500-1000',
    description: 'DataStream provides big data solutions and analytics platforms for Fortune 500 companies.',
    openPositions: [
      { id: 6, title: 'Data Engineer', type: 'Full-time', location: 'Chicago', applicants: 34 },
      { id: 7, title: 'Business Analyst', type: 'Contract', location: 'Remote', applicants: 19 }
    ],
    about: 'We help organizations make sense of their data. Our platforms process petabytes of data daily.',
    benefits: ['Health Insurance', 'Remote Work', 'Annual Bonus', 'Professional Development'],
    chatEnabled: true,
    boothNumber: 'A3'
  },
  {
    id: 4,
    name: 'CloudNine Systems',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=CloudNine',
    industry: 'Cloud Computing',
    size: '100-500',
    description: 'CloudNine offers cloud infrastructure and DevOps solutions for startups and enterprises.',
    openPositions: [
      { id: 8, title: 'DevOps Engineer', type: 'Full-time', location: 'Remote', applicants: 41 },
      { id: 9, title: 'Cloud Architect', type: 'Full-time', location: 'Seattle', applicants: 15 }
    ],
    about: 'Small team, big impact. We are a fast-growing startup with a passion for cloud technology.',
    benefits: ['Equity', 'Flexible Schedule', 'Conference Budget', 'Home Office Stipend'],
    chatEnabled: false,
    boothNumber: 'A4'
  },
  {
    id: 5,
    name: 'Global Finance Bank',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=GlobalFinance',
    industry: 'Finance',
    size: '5000+',
    description: 'Global Finance Bank is one of the world\'s leading financial institutions, serving millions of customers worldwide.',
    openPositions: [
      { id: 10, title: 'Investment Analyst', type: 'Full-time', location: 'New York', applicants: 67 },
      { id: 11, title: 'Risk Manager', type: 'Full-time', location: 'London', applicants: 28 },
      { id: 12, title: 'Financial Analyst', type: 'Internship', location: 'Multiple', applicants: 89 }
    ],
    about: 'With over 200 years of history, we continue to innovate in the financial services industry.',
    benefits: ['Premium Health Insurance', 'Pension', 'Bonuses', 'Career Development'],
    chatEnabled: true,
    boothNumber: 'B1'
  },
  {
    id: 6,
    name: 'WealthBuilders',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=WealthBuilders',
    industry: 'FinTech',
    size: '500-1000',
    description: 'WealthBuilders is revolutionizing personal finance with our innovative digital banking platform.',
    openPositions: [
      { id: 13, title: 'Backend Developer', type: 'Full-time', location: 'Remote', applicants: 38 },
      { id: 14, title: 'UX Designer', type: 'Full-time', location: 'Miami', applicants: 22 }
    ],
    about: 'We are a fintech disruptor making financial services accessible to everyone.',
    benefits: ['Stock Options', 'Health Insurance', 'Unlimited PTO', 'Learning Budget'],
    chatEnabled: true,
    boothNumber: 'B2'
  },
  {
    id: 7,
    name: 'Capital Investments Co',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Capital',
    industry: 'Investment',
    size: '100-500',
    description: 'Capital Investments Co manages investment portfolios for high-net-worth individuals and institutions.',
    openPositions: [
      { id: 15, title: 'Portfolio Manager', type: 'Full-time', location: 'Boston', applicants: 18 },
      { id: 16, title: 'Research Associate', type: 'Full-time', location: 'New York', applicants: 31 }
    ],
    about: 'Excellence in investment management for over 50 years.',
    benefits: ['Performance Bonuses', 'Profit Sharing', 'Health Insurance', 'MBA Sponsorship'],
    chatEnabled: false,
    boothNumber: 'B3'
  },
  {
    id: 8,
    name: 'MedTech Solutions',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=MedTech',
    industry: 'Healthcare',
    size: '500-1000',
    description: 'MedTech Solutions develops innovative medical devices and health technology platforms.',
    openPositions: [
      { id: 17, title: 'Clinical Research Manager', type: 'Full-time', location: 'Boston', applicants: 24 },
      { id: 18, title: 'Regulatory Affairs Specialist', type: 'Full-time', location: 'Washington DC', applicants: 16 }
    ],
    about: 'Improving lives through medical innovation.',
    benefits: ['Comprehensive Health', 'Research Budget', 'Conference Travel', 'Stock Options'],
    chatEnabled: true,
    boothNumber: 'C1'
  },
  {
    id: 9,
    name: 'PharmaGen Labs',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=PharmaGen',
    industry: 'Pharmaceutical',
    size: '1000-5000',
    description: 'PharmaGen Labs is a leading pharmaceutical company focused on developing breakthrough therapies.',
    openPositions: [
      { id: 19, title: 'Research Scientist', type: 'Full-time', location: 'San Diego', applicants: 42 },
      { id: 20, title: 'Drug Safety Associate', type: 'Contract', location: 'Remote', applicants: 28 }
    ],
    about: 'Dedicated to discovering and developing life-changing medicines.',
    benefits: ['Research Funding', 'Health Insurance', 'Relocation Assistance', 'Publication Support'],
    chatEnabled: true,
    boothNumber: 'C2'
  },
  {
    id: 10,
    name: 'BioHealth Innovations',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=BioHealth',
    industry: 'Biotechnology',
    size: '100-500',
    description: 'BioHealth Innovations is a biotech startup developing novel treatments for rare diseases.',
    openPositions: [
      { id: 21, title: 'Lab Technician', type: 'Full-time', location: 'Research Triangle', applicants: 35 },
      { id: 22, title: 'Bioinformatics Specialist', type: 'Full-time', location: 'Remote', applicants: 19 }
    ],
    about: 'Small team working on big science. Join us in making a difference.',
    benefits: ['Equity Options', 'Flexible Hours', 'Lab Budget', 'Publication Opportunities'],
    chatEnabled: false,
    boothNumber: 'C3'
  }
];

export const chatMessages = {
  1: [
    { id: 1, sender: 'company', text: 'Hi! Welcome to TechCorp Solutions booth. How can I help you today?', timestamp: '10:15 AM' },
    { id: 2, sender: 'user', text: 'Hi! I\'m interested in the Senior Software Engineer position. What are the key requirements?', timestamp: '10:16 AM' },
    { id: 3, sender: 'company', text: 'Great question! We\'re looking for 5+ years of experience with Java/Python, cloud platforms, and leadership skills. Would you like to schedule an interview?', timestamp: '10:18 AM' }
  ],
  2: [
    { id: 1, sender: 'company', text: 'Hello! Thanks for visiting InnovateLabs. What brings you here today?', timestamp: '11:30 AM' }
  ],
  5: [
    { id: 1, sender: 'company', text: 'Welcome to Global Finance Bank! Are you interested in our investment banking programs?', timestamp: '9:45 AM' }
  ]
};

export const industries = [
  'Technology',
  'Finance',
  'Healthcare',
  'Data Analytics',
  'Cloud Computing',
  'FinTech',
  'Investment',
  'Pharmaceutical',
  'Biotechnology'
];
