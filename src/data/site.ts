import type { ImageMetadata } from 'astro';

export type ProjectType = 'Full-stack' | 'Frontend' | 'Backend' | 'Móvil';

export type TechColor = 'violeta' | 'turquesa' | 'tinta';

export type TechLevel = 1 | 2 | 3 | 4;

export interface Profile {
  name: string;
  shortName: string;
  nameLines: [string, string];
  role: string;
  location: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  github: string;
  linkedin: string;
  cv: string;
  phrase: string;
  title: string;
  description: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  institution: string;
  program: string;
  period: string;
  note?: string;
}

export interface Project {
  name: string;
  summary: string;
  type: ProjectType;
  stack: string[];
  repo: string;
  image: ImageMetadata;
  contain?: boolean;
}

export interface TechItem {
  name: string;
  level: TechLevel;
}

export interface TechGroup {
  name: string;
  color: TechColor;
  items: TechItem[];
}

export const profile: Profile = {
  name: 'Rodolfo Andre Caballero Vilela',
  shortName: 'Rodolfo Caballero',
  nameLines: ['Rodolfo Andre', 'Caballero Vilela'],
  role: 'Desarrollador de software',
  location: 'San Martín de Porres, Lima',
  email: 'racaballerov@outlook.com',
  phone: '+51924022741',
  phoneDisplay: '924 022 741',
  github: 'https://github.com/Rodolfo-Andre',
  linkedin: 'https://www.linkedin.com/in/rodolfo-andre-caballero-vilela-82780a238/',
  cv: '/CV.pdf',
  // Los asteriscos marcan las palabras que se encienden con el scroll.
  phrase:
    '3 años creando aplicaciones web con *Angular*, *.NET* y *SQL\u00A0Server*. Me motiva aprender, cuidar la *calidad* del código y trabajar en *equipo*.',
  title: 'Rodolfo Caballero — Desarrollador de software',
  description:
    'Portafolio de Rodolfo Andre Caballero Vilela, desarrollador de software en Lima. 3 años de experiencia con Angular, .NET y SQL Server.',
};

export const experience: Experience[] = [
  {
    company: 'Tivit Latam',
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
  {
    company: 'Tivit Latam',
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
  {
    company: 'Grupo Lucky',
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
];

export const education: Education[] = [
  {
    institution: 'Universidad Privada del Norte',
    program: 'Ingeniería de Sistemas',
    period: 'Mar 2024 — Dic 2027 · En curso',
  },
  {
    institution: 'Cibertec',
    program: 'Computación e Informática',
    period: 'Mar 2021 — Dic 2023',
    note: 'Carrera de 3 años enfocada en el desarrollo de software, modelado de sistemas, metodologías ágiles y aplicaciones web.',
  },
  {
    institution: 'Silabuz',
    program: 'Bootcamp de desarrollo backend con Python',
    period: 'Oct 2022 — Feb 2023',
    note: 'Django, Flask, conceptos básicos de AWS y contenedores con Docker.',
  },
];

const projectImages = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.webp', {
  eager: true,
});

function projectImage(file: string): ImageMetadata {
  const image = projectImages[`../assets/projects/${file}.webp`];
  if (!image) throw new Error(`Falta la captura ${file}.webp en src/assets/projects/`);
  return image.default;
}

export const projects: Project[] = [
  {
    name: 'Comandas MVC',
    summary: 'Aplicación web con Java y Spring Boot y patrón MVC para gestionar comandas en restaurantes.',
    type: 'Full-stack',
    stack: ['Java', 'Spring Boot'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-mvc',
    image: projectImage('project-1'),
  },
  {
    name: 'Comandas Cliente',
    summary: 'Frontend con Next.js y MUI que consume la API del servidor.',
    type: 'Frontend',
    stack: ['Next.js', 'MUI'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-cliente',
    image: projectImage('project-2'),
  },
  {
    name: 'Comandas Servidor',
    summary: 'API con C# y ASP.NET Core, autenticación JWT y autorización por roles.',
    type: 'Backend',
    stack: ['C#', 'ASP.NET Core', 'JWT'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-servidor',
    image: projectImage('project-3'),
  },
  {
    name: 'Comandas Móvil',
    summary: 'App en Kotlin con Firebase, SQLite y un servicio REST en Spring.',
    type: 'Móvil',
    stack: ['Kotlin', 'Firebase', 'SQLite'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-movil',
    image: projectImage('project-4'),
    contain: true,
  },
  {
    name: 'CRUD de mascotas',
    summary: 'Flask con interfaz web y API documentada con Swagger.',
    type: 'Backend',
    stack: ['Python', 'Flask', 'Swagger'],
    repo: 'https://github.com/Rodolfo-Andre/flask-application',
    image: projectImage('project-5'),
  },
  {
    name: 'Makako Burger',
    summary: 'Sitio de comida rápida con promociones y carrito de compras.',
    type: 'Frontend',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/Rodolfo-Andre/makako-burger',
    image: projectImage('project-6'),
  },
  {
    name: 'Empleados · frontend',
    summary: 'Cliente React con Formik, Axios y Bootstrap.',
    type: 'Frontend',
    stack: ['React', 'Formik', 'Axios'],
    repo: 'https://github.com/Rodolfo-Andre/empleados-frontend-reactjs',
    image: projectImage('project-7'),
  },
  {
    name: 'Empleados · backend',
    summary: 'API paginada con Django REST y autenticación JWT (Simple JWT).',
    type: 'Backend',
    stack: ['Python', 'Django REST', 'JWT'],
    repo: 'https://github.com/Rodolfo-Andre/empleados-backend-django',
    image: projectImage('project-8'),
  },
  {
    name: 'Autenticación con Supabase',
    summary: 'Login con email, Google y GitHub en React y TypeScript.',
    type: 'Frontend',
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/Rodolfo-Andre/ejemplo-de-autenticacion',
    image: projectImage('project-9'),
  },
];

export const techGroups: TechGroup[] = [
  {
    name: 'Backend',
    color: 'violeta',
    items: [
      { name: 'C# / .NET', level: 3 },
      { name: 'Java / Spring Boot', level: 2 },
      { name: 'Python / Flask / Django', level: 2 },
    ],
  },
  {
    name: 'Frontend',
    color: 'turquesa',
    items: [
      { name: 'Angular / TypeScript', level: 3 },
      { name: 'React', level: 2 },
      { name: 'HTML / CSS / JavaScript', level: 3 },
    ],
  },
  {
    name: 'Datos',
    color: 'tinta',
    items: [
      { name: 'SQL Server', level: 3 },
      { name: 'MySQL', level: 2 },
      { name: 'MongoDB', level: 2 },
    ],
  },
];

export const alsoUsed: string[] = [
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
];
