import type { ImageMetadata } from 'astro';
import { en } from './locales/en';
import { es } from './locales/es';

export type Locale = 'es' | 'en';

export type ProjectType = 'fullstack' | 'frontend' | 'backend' | 'mobile';

export type TechColor = 'cobalto' | 'coral' | 'violeta';

export type TechLevel = 1 | 2 | 3 | 4;

export interface LocaleInfo {
  path: string;
  slug: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  code: string;
}

export const locales: readonly Locale[] = ['es', 'en'];

export const defaultLocale: Locale = 'es';

export const localeInfo: Record<Locale, LocaleInfo> = {
  es: {
    path: '/esp/',
    slug: 'esp',
    htmlLang: 'es',
    hreflang: 'es',
    ogLocale: 'es_PE',
    code: 'ESP',
  },
  en: {
    path: '/eng/',
    slug: 'eng',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    code: 'ENG',
  },
};

export const experienceIds = ['tivit-fullstack', 'tivit-intern', 'grupo-lucky'] as const;
export type ExperienceId = (typeof experienceIds)[number];

export const educationIds = ['upn', 'cibertec', 'silabuz'] as const;
export type EducationId = (typeof educationIds)[number];

export const projectIds = [
  'comandas-mvc',
  'comandas-cliente',
  'comandas-servidor',
  'comandas-movil',
  'crud-mascotas',
  'makako-burger',
  'empleados-frontend',
  'empleados-backend',
  'supabase-auth',
] as const;
export type ProjectId = (typeof projectIds)[number];

export const techGroupIds = ['backend', 'frontend', 'data'] as const;
export type TechGroupId = (typeof techGroupIds)[number];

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
  id: ExperienceId;
  company: string;
  role: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  id: EducationId;
  institution: string;
  program: string;
  period: string;
  note?: string;
}

export interface Project {
  id: ProjectId;
  name: string;
  summary: string;
  type: ProjectType;
  typeLabel: string;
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
  id: TechGroupId;
  name: string;
  color: TechColor;
  items: TechItem[];
}

export interface SiteCopy {
  profile: {
    role: string;
    phrase: string;
    title: string;
    description: string;
  };
  ui: {
    skipLink: string;
    navLabel: string;
    nav: {
      projects: string;
      contact: string;
      experience: string;
      stack: string;
    };
    language: {
      label: string;
      switchAction: string;
      names: Record<Locale, string>;
    };
    hero: {
      kicker: string;
      viewExperience: string;
      downloadCv: string;
      summary: string;
      orbit: string[];
      stats: { value: string; label: string }[];
      scroll: string;
    };
    ticker: string[];
    experience: {
      heading: string;
      kicker: string;
      timelineLabel: string;
      educationKicker: string;
      educationHeading: string;
    };
    projects: {
      heading: string;
      kicker: string;
      lead: string;
      hint: string;
      swipeHint: string;
      railLabel: string;
      imageAltPrefix: string;
      code: string;
      codeContext: string;
      types: Record<ProjectType, string>;
    };
    technologies: {
      heading: string;
      kicker: string;
      lead: string;
      alsoUsedHeading: string;
      legend: string;
      levelNames: Record<TechLevel, string>;
    };
    contact: {
      heading: string;
      kicker: string;
      lead: string;
      emailLabel: string;
      phoneLabel: string;
      locationLabel: string;
      socialLabel: string;
      copyEmail: string;
      copied: string;
      copyError: string;
    };
    footer: {
      tagline: string;
      backToTop: string;
    };
    notFound: {
      metaTitle: string;
      description: string;
      kicker: string;
      heading: string;
      message: string;
      backHome: string;
    };
  };
  experience: Record<
    ExperienceId,
    {
      role: string;
      period: string;
      highlights: string[];
      stack: string[];
    }
  >;
  education: Record<
    EducationId,
    {
      program: string;
      period: string;
      note?: string;
    }
  >;
  projects: Record<
    ProjectId,
    {
      name: string;
      summary: string;
    }
  >;
  techGroups: Record<TechGroupId, string>;
  alsoUsed: string[];
}

export interface Site {
  locale: Locale;
  info: LocaleInfo;
  path: string;
  copy: SiteCopy;
  profile: Profile;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  techGroups: TechGroup[];
  alsoUsed: string[];
}

const copies: Record<Locale, SiteCopy> = { es, en };

const baseProfile = {
  name: 'Rodolfo Andre Caballero Vilela',
  shortName: 'Rodolfo Caballero',
  nameLines: ['Rodolfo Andre', 'Caballero Vilela'] as [string, string],
  location: 'San Martín de Porres, Lima',
  email: 'racaballerov@outlook.com',
  phone: '+51924022741',
  phoneDisplay: '924 022 741',
  github: 'https://github.com/Rodolfo-Andre',
  linkedin: 'https://www.linkedin.com/in/rodolfo-andre-caballero-vilela-82780a238/',
};

const cvByLocale: Record<Locale, string> = {
  es: '/CV.pdf',
  en: '/CV_EN.pdf',
};

const experienceFacts: { id: ExperienceId; company: string }[] = [
  { id: 'tivit-fullstack', company: 'Tivit Latam' },
  { id: 'tivit-intern', company: 'Tivit Latam' },
  { id: 'grupo-lucky', company: 'Grupo Lucky' },
];

const educationFacts: { id: EducationId; institution: string }[] = [
  { id: 'upn', institution: 'Universidad Privada del Norte' },
  { id: 'cibertec', institution: 'Cibertec' },
  { id: 'silabuz', institution: 'Silabuz' },
];

const projectImages = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.webp', {
  eager: true,
});

function projectImage(file: string): ImageMetadata {
  const image = projectImages[`../assets/projects/${file}.webp`];
  if (!image) throw new Error(`Falta la captura ${file}.webp en src/assets/projects/`);
  return image.default;
}

interface ProjectFact {
  id: ProjectId;
  type: ProjectType;
  stack: string[];
  repo: string;
  image: ImageMetadata;
  contain?: boolean;
}

const projectFacts: ProjectFact[] = [
  {
    id: 'comandas-mvc',
    type: 'fullstack',
    stack: ['Java', 'Spring Boot'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-mvc',
    image: projectImage('project-1'),
  },
  {
    id: 'comandas-cliente',
    type: 'frontend',
    stack: ['Next.js', 'MUI'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-cliente',
    image: projectImage('project-2'),
  },
  {
    id: 'comandas-servidor',
    type: 'backend',
    stack: ['C#', 'ASP.NET Core', 'JWT'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-servidor',
    image: projectImage('project-3'),
  },
  {
    id: 'comandas-movil',
    type: 'mobile',
    stack: ['Kotlin', 'Firebase', 'SQLite'],
    repo: 'https://github.com/Rodolfo-Andre/sistema-de-comandas-movil',
    image: projectImage('project-4'),
    contain: true,
  },
  {
    id: 'crud-mascotas',
    type: 'backend',
    stack: ['Python', 'Flask', 'Swagger'],
    repo: 'https://github.com/Rodolfo-Andre/flask-application',
    image: projectImage('project-5'),
  },
  {
    id: 'makako-burger',
    type: 'frontend',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/Rodolfo-Andre/makako-burger',
    image: projectImage('project-6'),
  },
  {
    id: 'empleados-frontend',
    type: 'frontend',
    stack: ['React', 'Formik', 'Axios'],
    repo: 'https://github.com/Rodolfo-Andre/empleados-frontend-reactjs',
    image: projectImage('project-7'),
  },
  {
    id: 'empleados-backend',
    type: 'backend',
    stack: ['Python', 'Django REST', 'JWT'],
    repo: 'https://github.com/Rodolfo-Andre/empleados-backend-django',
    image: projectImage('project-8'),
  },
  {
    id: 'supabase-auth',
    type: 'frontend',
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/Rodolfo-Andre/ejemplo-de-autenticacion',
    image: projectImage('project-9'),
  },
];

interface TechGroupFact {
  id: TechGroupId;
  color: TechColor;
  items: TechItem[];
}

const techGroupFacts: TechGroupFact[] = [
  {
    id: 'backend',
    color: 'cobalto',
    items: [
      { name: 'C# / .NET', level: 3 },
      { name: 'Java / Spring Boot', level: 2 },
      { name: 'Python / Flask / Django', level: 2 },
    ],
  },
  {
    id: 'frontend',
    color: 'coral',
    items: [
      { name: 'Angular / TypeScript', level: 3 },
      { name: 'React', level: 2 },
      { name: 'HTML / CSS / JavaScript', level: 3 },
    ],
  },
  {
    id: 'data',
    color: 'violeta',
    items: [
      { name: 'SQL Server', level: 3 },
      { name: 'MySQL', level: 2 },
      { name: 'MongoDB', level: 2 },
    ],
  },
];

function buildSite(locale: Locale): Site {
  const copy = copies[locale];
  const info = localeInfo[locale];

  return {
    locale,
    info,
    path: info.path,
    copy,
    profile: { ...baseProfile, ...copy.profile, cv: cvByLocale[locale] },
    experience: experienceFacts.map((fact) => ({ ...fact, ...copy.experience[fact.id] })),
    education: educationFacts.map((fact) => ({ ...fact, ...copy.education[fact.id] })),
    projects: projectFacts.map((fact) => ({
      ...fact,
      ...copy.projects[fact.id],
      typeLabel: copy.ui.projects.types[fact.type],
    })),
    techGroups: techGroupFacts.map((fact) => ({ ...fact, name: copy.techGroups[fact.id] })),
    alsoUsed: copy.alsoUsed,
  };
}

const sites: Record<Locale, Site> = {
  es: buildSite('es'),
  en: buildSite('en'),
};

export function getSite(locale: Locale): Site {
  return sites[locale];
}
