import type { SiteCopy } from '../site';

export const en = {
  profile: {
    role: 'Software developer',
    phrase:
      '3 years building web applications with *Angular*, *.NET* and *SQL\u00A0Server*. I am motivated by learning, caring about code *quality* and working as part of a *team*.',
    title: 'Rodolfo Caballero — Software developer',
    description:
      'Portfolio of Rodolfo Andre Caballero Vilela, a software developer in Lima. 3 years of experience with Angular, .NET and SQL Server.',
  },
  ui: {
    skipLink: 'Skip to content',
    navLabel: 'Main',
    nav: {
      projects: 'Projects',
      contact: 'Contact',
      experience: 'Experience',
      stack: 'Stack',
    },
    language: {
      label: 'Language',
      switchAction: 'Change language',
      names: {
        es: 'Spanish',
        en: 'English',
      },
    },
    hero: {
      kicker: 'Full stack developer · Lima, Peru',
      viewExperience: 'View experience',
      downloadCv: 'Download CV',
      summary:
        'I develop and maintain complete web applications: clear interfaces, solid APIs and efficient databases.',
      orbit: ['Angular', '.NET', 'SQL Server', 'React'],
      stats: [
        { value: '03', label: 'years of experience' },
        { value: 'Full stack', label: 'Angular · .NET · SQL Server' },
        { value: 'Lima', label: 'Peru' },
      ],
      scroll: 'Scroll',
    },
    ticker: [
      'Angular',
      '.NET',
      'SQL Server',
      'APIs',
      'Microfrontends',
      'Microservices',
      'Code quality',
      'React',
      'Python',
      'MongoDB',
    ],
    experience: {
      heading: 'Experience',
      kicker: 'Track record',
      timelineLabel: 'Professional experience',
      educationKicker: 'Academic base',
      educationHeading: 'Education',
    },
    projects: {
      heading: 'Projects',
      kicker: 'Project archive',
      lead: 'Nine personal and academic projects: from the data model and the API to the web and mobile interface.',
      hint: 'Keep scrolling to browse the portfolio',
      swipeHint: 'Swipe to browse the archive',
      railLabel: 'Project archive',
      imageAltPrefix: 'Screenshot of',
      code: 'Code',
      codeContext: 'for',
      types: {
        fullstack: 'Full-stack',
        frontend: 'Frontend',
        backend: 'Backend',
        mobile: 'Mobile',
      },
    },
    technologies: {
      heading: 'Stack',
      kicker: 'Tools',
      lead: 'Technologies I have used to build complete applications.',
      alsoUsedHeading: 'Also used',
      legend: 'Level: 1 dot basic · 2 intermediate · 3 advanced · 4 expert.',
      levelNames: {
        1: 'Basic level',
        2: 'Intermediate level',
        3: 'Advanced level',
        4: 'Expert level',
      },
    },
    contact: {
      heading: 'Contact',
      kicker: 'Next step',
      lead: 'Open to job opportunities and challenging projects. Write to me.',
      emailLabel: 'Email me',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      socialLabel: 'Links',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      copyError: 'Could not copy',
    },
    footer: {
      tagline: 'Designed and built with Astro',
      backToTop: 'Back to top',
    },
    notFound: {
      metaTitle: 'Page not found — Rodolfo Caballero',
      description: 'The page you are looking for does not exist or has moved.',
      kicker: 'Error 404',
      heading: 'Page not found',
      message: 'The page you are looking for does not exist or has moved.',
      backHome: 'Back to home',
    },
  },
  experience: {
    'tivit-fullstack': {
      role: 'Full Stack Developer',
      period: 'Jan 2025 — Nov 2026',
      highlights: [
        'Development and support of web applications with Angular (microfrontends), .NET (microservices) and SQL Server.',
        'Development of responsive interfaces and optimization of SQL queries.',
        'Analysis and resolution of SonarQube findings to improve code quality and maintainability.',
        'Automation of processes with Python scripts and development of a React application with the support of AI tools.',
        'Maintenance and new features in .NET Framework applications with jQuery and SQL Server.',
      ],
      stack: ['Angular', '.NET', 'SQL Server', 'SonarQube', 'Python', 'React', 'Microservices'],
    },
    'tivit-intern': {
      role: 'Full Stack Intern',
      period: 'Jun 2024 — Jan 2025',
      highlights: [
        'Development and maintenance of web applications with Angular, .NET, SQL Server and MongoDB.',
        'Implementation of features following development and security best practices.',
        'Development of responsive interfaces and user experience improvements.',
        'Deployments to IIS servers in development, testing and production environments.',
      ],
      stack: ['Angular', '.NET', 'SQL Server', 'MongoDB', 'IIS'],
    },
    'grupo-lucky': {
      role: 'Web Development Intern',
      period: 'Nov 2023 — Apr 2024',
      highlights: [
        'Implementation of features and updates in a .NET Framework (C#) application with jQuery, Bootstrap and SQL Server.',
        'Creation and modification of stored procedures, tables and triggers in SQL Server.',
        'Development and implementation of views and controllers.',
        'Implementation of features in a web application with Angular and .NET.',
      ],
      stack: ['.NET Framework', 'C#', 'jQuery', 'Bootstrap', 'SQL Server', 'Angular'],
    },
  },
  education: {
    upn: {
      program: 'Systems Engineering',
      period: 'Mar 2024 — Dec 2027 · In progress',
    },
    cibertec: {
      program: 'Computing and Informatics',
      period: 'Mar 2021 — Dec 2023',
      note: '3-year program focused on software development, systems modeling, agile methodologies and web applications.',
    },
    silabuz: {
      program: 'Backend Development Bootcamp with Python',
      period: 'Oct 2022 — Feb 2023',
      note: 'Django, Flask, AWS fundamentals and containers with Docker.',
    },
  },
  projects: {
    'comandas-mvc': {
      name: 'Orders MVC',
      summary:
        'Web application built with Java, Spring Boot and the MVC pattern to manage orders in restaurants.',
    },
    'comandas-cliente': {
      name: 'Orders Client',
      summary: 'Frontend built with Next.js and MUI that consumes the server API.',
    },
    'comandas-servidor': {
      name: 'Orders Server',
      summary: 'API built with C# and ASP.NET Core, JWT authentication and role-based authorization.',
    },
    'comandas-movil': {
      name: 'Orders Mobile',
      summary: 'Kotlin app with Firebase, SQLite and a REST service in Spring.',
    },
    'crud-mascotas': {
      name: 'Pet CRUD',
      summary: 'Flask app with a web interface and an API documented with Swagger.',
    },
    'makako-burger': {
      name: 'Makako Burger',
      summary: 'Fast food website with promotions and a shopping cart.',
    },
    'empleados-frontend': {
      name: 'Employees · frontend',
      summary: 'React client built with Formik, Axios and Bootstrap.',
    },
    'empleados-backend': {
      name: 'Employees · backend',
      summary: 'Paginated API with Django REST and JWT authentication (Simple JWT).',
    },
    'supabase-auth': {
      name: 'Authentication with Supabase',
      summary: 'Login with email, Google and GitHub built with React and TypeScript.',
    },
  },
  techGroups: {
    backend: 'Backend',
    frontend: 'Frontend',
    data: 'Data',
  },
  alsoUsed: [
    'SonarQube',
    'AWS',
    'Docker',
    'Git',
    '.NET Framework',
    'jQuery',
    'Bootstrap',
    'Tailwind CSS',
    'Kotlin',
    'IIS',
    'JWT',
    'Swagger',
    'Microservices',
  ],
} satisfies SiteCopy;
