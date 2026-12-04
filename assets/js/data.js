export const EXPERIENCE = [
  {
    company: 'Google',
    icon: './assets/images/logo_google_g.svg',
    badge: 'Current · 5 years',
    role: 'Senior Software Engineer (Nov 2026 – Present) · Software Engineer (Jan 2022 – Nov 2026)',
    dates: 'Jan 2022 – Present',
    location: '🇬🇧 London, United Kingdom',
    domains: ['monetization', 'distributed'],
    summary:
      'Driving Google Play Developer Monetization and Google Play Console to be the Platform of Choice for both Developers and Buyers as the most trusted marketplace.',
    highlight:
      'Key member of the team delivering Google Play User Choice Billing — enabling Android app developers to offer alternative payment systems alongside Google Play Billing.',
    bullets: [
      'Architect and deliver core Play Developer Monetization backend and Play Console workflows serving global Android developers and buyers.',
      'Delivered features for the Play User Choice Billing Pilot in Google Play Console.',
      'Promoted to Senior Software Engineer in Nov 2026.',
    ],
    skills: ['Java', 'Guice', 'Angular', 'Dart', 'Google Play Console', 'Monetization'],
  },
  {
    company: 'Collibra',
    icon: './assets/images/logo_collibra.svg',
    badge: 'Data Intelligence Cloud',
    role: 'Software Engineer',
    dates: 'Mar 2021 – Dec 2021',
    location: '🇧🇪 Brussels, Belgium',
    domains: ['privacy', 'distributed'],
    summary:
      'Engineered automated privacy governance workflows for Global 2000 enterprises on Collibra’s Data Intelligence Cloud.',
    highlight:
      'Collibra Data Privacy — automating GDPR & CCPA compliance procedures with data intelligence.',
    bullets: [
      'Built an interactive assessment tool automating GDPR and CCPA compliance procedures.',
      'Set up containerized production and testing environments with Docker and Kubernetes.',
    ],
    skills: ['Java', 'Spring Boot', 'Kubernetes', 'Docker', 'React.js', 'Data Privacy'],
  },
  {
    company: 'Privitar (Acquired by Informatica)',
    icon: './assets/images/logo_privitar.svg',
    badge: 'Team Lead',
    role: 'Software Engineer Team Lead',
    dates: 'Sep 2018 – Mar 2021',
    location: '🇬🇧 London, United Kingdom',
    domains: ['privacy', 'distributed'],
    summary:
      'Led engineering for Privitar’s policy-based Data Privacy Platform, delivering reversible tokenisation for large-scale data pipelines prior to its acquisition by Informatica.',
    highlight:
      'Owned enterprise pipeline integrations (NiFi, Kafka, Hadoop) and production security patch releases.',
    bullets: [
      'Led integration with external large-scale data pipelines including Apache NiFi, Kafka, and Hadoop.',
      'Integrated core platform with GCP including ephemeral Dockerised system test suites.',
      'Researched, prototyped, and built an in-house framework supporting multiple Hadoop vendors via custom class loaders, dynamic proxies, and service loading.',
      'Owned patch releases resolving security issues on customer production installations and partnered with Support & Services.',
    ],
    skills: ['Java', 'Spring Boot', 'Kafka', 'Hadoop', 'Apache NiFi', 'GCP', 'Docker', 'Data Privacy'],
  },
  {
    company: 'AC Partners',
    icon: './assets/images/logo_ac_partners.svg',
    badge: 'Consultancy',
    role: 'Full Stack Software Engineer',
    dates: 'Sep 2016 – Aug 2018',
    location: '🇧🇪 Brussels, Belgium',
    domains: ['geospatial', 'distributed'],
    summary:
      'Full-stack spatial engineering and resilient backend architecture for public-sector environmental planning in Flanders.',
    highlight:
      'RUP Advice Test — interactive spatial planning platform determining statutory advisory bodies based on polygon geography.',
    bullets: [
      'Built an interactive Polymer map for drawing polygon areas with OpenLayers and REST services for geographical calculations with GeoTools.',
      'Improved SPA page-load performance and increased system resilience with event sourcing and automatic failure resolution.',
      'Delivered a project originally 3 months behind schedule and assumed technical ownership during team transitions.',
    ],
    skills: ['Java', 'Spring Boot', 'OpenLayers', 'GeoTools', 'Polymer.js', 'AngularJS', 'PostgreSQL'],
  },
  {
    company: 'DXC Technology',
    icon: './assets/images/logo_dxc.svg',
    badge: 'Consultancy',
    role: 'Full Stack Engineer',
    dates: 'Oct 2015 – Sep 2016',
    location: '🇧🇪 Brussels, Belgium',
    domains: ['geospatial'],
    summary:
      'Delivered legal-tech web portals and phased production data migrations under tight statutory deadlines.',
    highlight:
      'e-Deposit Web Portal — enabling citizens, companies, and lawyers to file court procedural documents online.',
    bullets: [
      'Designed, implemented, and presented profile management workflows and roll-out data analytics to product owners.',
      'Delivered project within a strict 3-month schedule while splitting data migration into business-owner-controlled phases.',
    ],
    skills: ['Java', 'Struts', 'Tapestry 5', 'JavaScript', 'SQL'],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'languages',
    title: 'Languages',
    items: [
      { name: 'Java', core: true },
      { name: 'Java EE', core: true },
      { name: 'Python', core: true },
      { name: 'Dart', core: false },
      { name: 'JavaScript / TypeScript', core: true },
      { name: 'C / C++', core: false },
      { name: 'SQL', core: true },
    ],
  },
  {
    category: 'backend',
    title: 'Backend & Architecture',
    items: [
      { name: 'Spring Boot', core: true },
      { name: 'Spring Framework', core: true },
      { name: 'Guice', core: true },
      { name: 'Microservices', core: true },
      { name: 'Event Sourcing', core: false },
      { name: 'REST & Web Services', core: true },
      { name: 'Hibernate / JPA', core: false },
      { name: 'Maven & Project Lombok', core: true },
      { name: 'JUnit / Mockito', core: true },
    ],
  },
  {
    category: 'cloud',
    title: 'Cloud, Containers & Ops',
    items: [
      { name: 'Kubernetes', core: true },
      { name: 'Docker', core: true },
      { name: 'Helm', core: false },
      { name: 'Google Cloud (GCP)', core: true },
      { name: 'Apache Kafka', core: false },
      { name: 'Apache NiFi', core: false },
      { name: 'Hadoop Ecosystem', core: false },
      { name: 'DevOps & CI/CD', core: true },
    ],
  },
  {
    category: 'frontend',
    title: 'Web & Frontend',
    items: [
      { name: 'Angular', core: true },
      { name: 'React.js', core: true },
      { name: 'OpenLayers', core: false },
      { name: 'Polymer.js / GWT', core: false },
      { name: 'Vaadin', core: false },
      { name: 'HTML5 / CSS3', core: true },
    ],
  },
  {
    category: 'data',
    title: 'AI, Machine Learning & Data Privacy',
    items: [
      { name: 'Artificial Intelligence', core: true },
      { name: 'Machine Learning', core: true },
      { name: 'Computer Vision (OpenCV)', core: true },
      { name: 'Data Privacy (GDPR/CCPA)', core: true },
      { name: 'Tokenisation at Scale', core: true },
      { name: 'PostgreSQL / Oracle', core: true },
      { name: 'Incremental & Online Learning', core: false },
      { name: 'GeoTools', core: false },
    ],
  },
  {
    category: 'backend',
    title: 'Engineering Leadership',
    items: [
      { name: 'Play Developer Monetization', core: true },
      { name: 'Technical Leadership', core: true },
      { name: 'System Design', core: true },
      { name: 'Security Patch Releases', core: true },
      { name: 'API Design (Google AIPs)', core: false },
      { name: 'Design Patterns', core: true },
    ],
  },
];

export const EDUCATION = [
  {
    school: '🇧🇪 KU Leuven',
    icon: './assets/images/logo_kuleuven.svg',
    alt: 'KU Leuven',
    year: '2015',
    isAiMaster: true,
    badge: 'AI Master’s · Computer Vision & ML',
    degree: 'Master of Artificial Intelligence (Master-after-Master)',
    focus: 'Dedicated postgraduate AI programme focused on statistical & deep machine learning, computer vision, natural language processing, and probabilistic reasoning.',
    thesis: 'Thesis: "CSI Leuven: Bloodstain Pattern Analysis" — Computer Vision & forensic trajectory reconstruction',
    courses: [
      'Machine Learning & Inductive Inference',
      'Computer Vision',
      'Neural Networks & Deep Learning',
      'Natural Language Processing',
      'Probabilistic Graphical Models',
      'Uncertainty in AI',
      'Knowledge Representation',
    ],
  },
  {
    school: '🇧🇪 KU Leuven',
    icon: './assets/images/logo_kuleuven.svg',
    alt: 'KU Leuven',
    year: '2014',
    isAiMaster: true,
    badge: 'AI Specialization · Machine Learning',
    degree: 'Master of Science in Computer Science — Artificial Intelligence',
    focus: 'Graduate Computer Science degree specializing in Artificial Intelligence, online/incremental learning algorithms, data mining, and large-scale intelligent systems.',
    thesis: 'Thesis: "iMauve: Incrementeel leren van lineaire modelbomen" — Incremental Learning of Linear Model Trees',
    courses: [
      'Artificial Intelligence',
      'Machine Learning & Data Mining',
      'Knowledge Representation & Reasoning',
      'Declarative Languages & Logic',
      'Algorithms & Complexity',
      'Distributed Systems',
    ],
  },
  {
    school: '🇧🇪 Ghent University',
    icon: './assets/images/logo_ugent.svg',
    alt: 'Ghent University',
    year: '2012',
    isAiMaster: false,
    degree: 'Bachelor of Science in Engineering — Electrical & Electronics Engineering',
    thesis: '',
  },
  {
    school: '🇧🇪 Ghent University',
    icon: './assets/images/logo_ugent.svg',
    alt: 'Ghent University',
    year: '2011',
    isAiMaster: false,
    degree: 'Bachelor of Science in Engineering — Computer Science',
    thesis: '',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Oracle Certified Associate, Java SE 8 Programmer I',
    issuer: 'Oracle',
    icon: './assets/images/logo_oracle_java.svg',
    alt: 'Oracle Java',
  },
  {
    name: 'Emergency First Aid at Work',
    issuer: '🇬🇧 British Red Cross · Jan 2023',
    icon: './assets/images/logo_red_cross.svg',
    alt: 'British Red Cross',
  },
  {
    name: 'Kubernetes: Package Management with Helm',
    issuer: 'LinkedIn Learning · Nov 2021',
    icon: './assets/images/logo_kubernetes.svg',
    alt: 'Kubernetes',
  },
  {
    name: 'Kubernetes: Microservices & Learning Kubernetes',
    issuer: 'LinkedIn Learning · Nov 2021',
    icon: './assets/images/logo_kubernetes.svg',
    alt: 'Kubernetes',
  },
  {
    name: 'Learning Docker',
    issuer: 'LinkedIn Learning · Nov 2021',
    icon: './assets/images/logo_docker.svg',
    alt: 'Docker',
  },
];

export const COMMANDS = [
  { label: 'Launch STRATA // LONDON Live 3D Demo', tag: 'LIVE DEMO', action: 'url', target: 'https://vjeetje.github.io/strata-london/?demo=1' },
  { label: 'Launch STRATA // LONDON 45s Guided Tour', tag: 'LIVE DEMO', action: 'url', target: 'https://vjeetje.github.io/strata-london/?demo=1&tour=1' },
  { label: 'Play Savage DRX in Browser', tag: 'LIVE DEMO', action: 'url', target: 'https://vjeetje.github.io/savage-drx/' },
  { label: 'Inspect Runaway Robot Solver on GitHub', tag: 'PROJECT 03', action: 'url', target: 'https://github.com/vjeetje/RunawayRobot' },
  { label: 'Jump to Featured Projects', tag: 'SECTION', action: 'scroll', target: '#projects' },
  { label: 'Jump to Engineering Experience', tag: 'SECTION', action: 'scroll', target: '#experience' },
  { label: 'Jump to Skills & Stack', tag: 'SECTION', action: 'scroll', target: '#skills' },
  { label: 'Jump to Education & Certifications', tag: 'SECTION', action: 'scroll', target: '#education' },
  { label: 'Open GitHub Profile (@vjeetje)', tag: 'EXTERNAL', action: 'url', target: 'https://github.com/vjeetje' },
  { label: 'Open LinkedIn Profile', tag: 'EXTERNAL', action: 'url', target: 'https://www.linkedin.com/in/xrasschaert/' },
  { label: 'Read Java 22 Constructor Article', tag: 'WRITING', action: 'url', target: 'https://www.linkedin.com/pulse/java-22-constructor-makeover-you-need-know-xavier-rasschaert-disje/' },
];
