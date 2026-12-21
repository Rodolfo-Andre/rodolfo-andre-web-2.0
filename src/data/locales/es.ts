import type { SiteCopy } from '../site';

export const es = {
  profile: {
    role: 'Desarrollador de software',
    phrase:
      '3 años creando aplicaciones web con *Angular*, *.NET* y *SQL\u00A0Server*. Me motiva aprender, cuidar la *calidad* del código y trabajar en *equipo*.',
    title: 'Rodolfo Caballero — Desarrollador de software',
    description:
      'Portafolio de Rodolfo Andre Caballero Vilela, desarrollador de software en Lima. 3 años de experiencia con Angular, .NET y SQL Server.',
  },
  ui: {
    skipLink: 'Saltar al contenido',
    navLabel: 'Principal',
    nav: {
      profile: 'Perfil',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    language: {
      label: 'Idioma',
      switchAction: 'Cambiar idioma',
      names: {
        es: 'Español',
        en: 'Inglés',
      },
    },
    hero: {
      viewExperience: 'Ver experiencia',
      downloadCv: 'Descargar CV',
    },
    experience: {
      heading: 'Experiencia',
      timelineLabel: 'Trayectoria profesional',
      educationHeading: 'Formación',
    },
    projects: {
      heading: 'Proyectos',
      imageAltPrefix: 'Captura de',
      code: 'Código',
      codeContext: 'de',
      types: {
        fullstack: 'Full-stack',
        frontend: 'Frontend',
        backend: 'Backend',
        mobile: 'Móvil',
      },
    },
    technologies: {
      heading: 'Tecnologías',
      alsoUsedHeading: 'También he usado',
      legend: 'Nivel: 1 punto básico · 2 intermedio · 3 avanzado · 4 experto.',
      levelNames: {
        1: 'Nivel básico',
        2: 'Nivel intermedio',
        3: 'Nivel avanzado',
        4: 'Nivel experto',
      },
    },
    contact: {
      heading: 'Contacto',
    },
    notFound: {
      metaTitle: 'Página no encontrada — Rodolfo Caballero',
      description: 'La página que buscas no existe o cambió de lugar.',
      heading: 'Página no encontrada',
      message: 'La página que buscas no existe o cambió de lugar.',
      backHome: 'Volver al inicio',
    },
  },
  experience: {
    'tivit-fullstack': {
      role: 'Desarrollador Full Stack',
      period: 'Ene 2025 — Nov 2026',
      highlights: [
        'Desarrollo y soporte de aplicaciones web con Angular (microfrontends), .NET (microservicios) y SQL Server.',
        'Desarrollo de interfaces responsivas y optimización de consultas SQL.',
        'Análisis y resolución de observaciones de SonarQube para mejorar la calidad y mantenibilidad del código.',
        'Automatización de procesos con scripts en Python y desarrollo de una aplicación React con apoyo de herramientas de IA.',
      ],
      stack: ['Angular', '.NET', 'SQL Server', 'SonarQube', 'Python', 'React', 'Microservicios'],
    },
    'tivit-intern': {
      role: 'Practicante Full Stack',
      period: 'Jun 2024 — Ene 2025',
      highlights: [
        'Desarrollo y mantenimiento de aplicaciones web con Angular, .NET, SQL Server y MongoDB.',
        'Implementación de funcionalidades con buenas prácticas de desarrollo y seguridad.',
        'Desarrollo de interfaces responsivas y mejoras en la experiencia de usuario.',
        'Despliegues a servidor IIS en entornos de desarrollo, pruebas y producción.',
      ],
      stack: ['Angular', '.NET', 'SQL Server', 'MongoDB', 'IIS'],
    },
    'grupo-lucky': {
      role: 'Practicante de Desarrollo Web',
      period: 'Nov 2023 — Abr 2024',
      highlights: [
        'Implementación de funcionalidades y actualizaciones en una aplicación .NET Framework (C#) con jQuery, Bootstrap y SQL Server.',
        'Creación y modificación de procedimientos almacenados, tablas y triggers en SQL Server.',
        'Desarrollo e implementación de vistas y controladores.',
        'Implementación de funcionalidades en una aplicación web con Angular y .NET.',
      ],
      stack: ['.NET Framework', 'C#', 'jQuery', 'Bootstrap', 'SQL Server', 'Angular'],
    },
  },
  education: {
    upn: {
      program: 'Ingeniería de Sistemas',
      period: 'Mar 2024 — Dic 2027 · En curso',
    },
    cibertec: {
      program: 'Computación e Informática',
      period: 'Mar 2021 — Dic 2023',
      note: 'Carrera de 3 años enfocada en el desarrollo de software, modelado de sistemas, metodologías ágiles y aplicaciones web.',
    },
    silabuz: {
      program: 'Bootcamp de desarrollo backend con Python',
      period: 'Oct 2022 — Feb 2023',
      note: 'Django, Flask, conceptos básicos de AWS y contenedores con Docker.',
    },
  },
  projects: {
    'comandas-mvc': {
      name: 'Comandas MVC',
      summary:
        'Aplicación web con Java y Spring Boot y patrón MVC para gestionar comandas en restaurantes.',
    },
    'comandas-cliente': {
      name: 'Comandas Cliente',
      summary: 'Frontend con Next.js y MUI que consume la API del servidor.',
    },
    'comandas-servidor': {
      name: 'Comandas Servidor',
      summary: 'API con C# y ASP.NET Core, autenticación JWT y autorización por roles.',
    },
    'comandas-movil': {
      name: 'Comandas Móvil',
      summary: 'App en Kotlin con Firebase, SQLite y un servicio REST en Spring.',
    },
    'crud-mascotas': {
      name: 'CRUD de mascotas',
      summary: 'Flask con interfaz web y API documentada con Swagger.',
    },
    'makako-burger': {
      name: 'Makako Burger',
      summary: 'Sitio de comida rápida con promociones y carrito de compras.',
    },
    'empleados-frontend': {
      name: 'Empleados · frontend',
      summary: 'Cliente React con Formik, Axios y Bootstrap.',
    },
    'empleados-backend': {
      name: 'Empleados · backend',
      summary: 'API paginada con Django REST y autenticación JWT (Simple JWT).',
    },
    'supabase-auth': {
      name: 'Autenticación con Supabase',
      summary: 'Login con email, Google y GitHub en React y TypeScript.',
    },
  },
  techGroups: {
    backend: 'Backend',
    frontend: 'Frontend',
    data: 'Datos',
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
    'Microservicios',
  ],
} satisfies SiteCopy;
