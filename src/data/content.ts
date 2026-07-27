export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
};

export type Study = {
  degree: string;
  school: string;
  period: string;
  status: string;
};

export type LanguageSkill = {
  name: string;
  level: string;
};

export type Project = {
  title: string;
  description: string;
  link: string;
  tags: string[];
};

export type SiteContent = {
  meta: {
    title: string;
  };
  nav: {
    about: string;
    experience: string;
    education: string;
    skills: string;
    projects: string;
    contact: string;
  };
  hero: {
    kicker: string;
    name: string;
    roles: string[];
    location: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
    photoAlt: string;
  };
  about: {
    title: string;
    summary: string;
  };
  experience: {
    title: string;
    jobs: Job[];
  };
  education: {
    title: string;
    studies: Study[];
    languagesTitle: string;
    languages: LanguageSkill[];
  };
  skills: {
    title: string;
    groups: { label: string; items: string[] }[];
  };
  projects: {
    title: string;
    subtitle: string;
    items: Project[];
  };
  contact: {
    title: string;
    text: string;
    email: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
};

const es: SiteContent = {
  meta: { title: "Santiago Gallego Henao — Portafolio" },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    education: "Educación",
    skills: "Habilidades",
    projects: "Proyectos",
    contact: "Contacto",
  },
  hero: {
    kicker: "Hola, soy",
    name: "Santiago Gallego Henao",
    roles: [
      "Ingeniero de Sistemas",
      "Analista de Datos",
      "MLOps",
      "Desarrollo Backend",
      "Cloud",
      "Automatización de Procesos",
    ],
    location: "Medellín, Colombia",
    ctaPrimary: "Descargar CV",
    ctaSecondary: "Ver experiencia",
    scrollHint: "Desplázate",
    photoAlt: "Foto de Santiago Gallego Henao",
  },
  about: {
    title: "Sobre mí",
    summary:
      "Ingeniero de Sistemas e Informática con experiencia práctica en minería y análisis de datos, aprendizaje de máquina, Inteligencia Artificial, desarrollo backend y frontend, e infraestructura en la nube, automatizaciones y RPA con Python y Databricks. Fortalezas en pensamiento analítico, adaptación rápida a nuevas tecnologías, gestión integral de proyectos y capacidad para trabajar a lo largo de todo el stack, desde pipelines de datos hasta despliegues en producción. Persona creativa, con gran interés por el aprendizaje continuo y un enfoque diferenciador en cada proyecto.",
  },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        role: "Ingeniero de Sistemas — Práctica Laboral",
        company: "ISA",
        period: "Enero 2026 — Presente",
        location: "Medellín",
        bullets: [
          "Diseño y ejecución de procesos ETL y automatizaciones (RPA) sobre Databricks para la optimización de flujos de trabajo.",
          "Construcción de tableros e informes de visualización de datos en Power BI para la toma de decisiones.",
          "Creación de agentes de inteligencia artificial con Copilot Studio para la automatización de procesos internos.",
          "Desarrollo de soluciones sobre SharePoint Framework (SPFx) integradas con el tenant de Microsoft 365.",
          "Administración y gestión de servicios en la nube dentro del tenant corporativo de Microsoft.",
        ],
        tech: ["Databricks", "Power BI", "Copilot Studio", "SharePoint Framework", "Microsoft Azure", "RPA", "ETL"],
      },
      {
        role: "Desarrollador Backend",
        company: "Imaginar App",
        period: "Enero 2023 — Enero 2026",
        location: "Medellín",
        bullets: [
          "Desarrollo y mantenimiento de APIs REST con Node.js.",
          "Gestión de servicios e infraestructura en la nube con AWS.",
          "Integración y orquestación de microservicios y sistemas distribuidos.",
          "Contenerización y despliegue de aplicaciones con Docker.",
        ],
        tech: ["Node.js", "AWS", "Docker", "APIs REST"],
      },
      {
        role: "Proyectos Académicos — Estudiante de Ingeniería de Sistemas",
        company: "Universidad Pontificia Bolivariana",
        period: "Enero 2021 — Enero 2026",
        location: "Medellín",
        bullets: [
          "Implementación de modelos de machine learning supervisados y no supervisados en Python, Weka y KNIME para minería de datos predictiva y descriptiva.",
          "Desarrollo de modelos de ML para detección de emociones en video mediante técnicas de visión por computadora.",
          "Líder de desarrollo backend de una plataforma de evaluación de proveedores bajo normativa ICONTEC — API REST con Spring Boot (Java) y MySQL — en colaboración con el CTIC de la UPB.",
          "Construcción de un portal de visualización de datos IoT para el campus universitario con PlatformIO y Streamlit.",
          "Despliegue de plataformas sociales en la nube con distintos patrones de arquitectura usando Node.js, React, TypeScript y Firebase.",
          "Gestión de servicios AWS para el despliegue de aplicaciones y orquestación de sistemas distribuidos con Docker.",
        ],
        tech: [
          "Python",
          "Weka",
          "KNIME",
          "Spring Boot",
          "Java",
          "MySQL",
          "Node.js",
          "React",
          "TypeScript",
          "Firebase",
          "Streamlit",
          "AWS",
          "Docker",
          "PlatformIO",
          "Angular",
        ],
      },
    ],
  },
  education: {
    title: "Educación",
    studies: [
      {
        degree: "Maestría en Ciencia de Datos e Inteligencia Artificial",
        school: "Universidad Pontificia Bolivariana",
        period: "Enero 2026 — Presente",
        status: "En curso",
      },
      {
        degree: "Ingeniería de Sistemas e Informática",
        school: "Universidad Pontificia Bolivariana",
        period: "Enero 2021 — Enero 2026",
        status: "En curso — Último semestre",
      },
      {
        degree: "Bachillerato Académico",
        school: "Colegio Corazonista",
        period: "Enero 2009 — Enero 2020",
        status: "Finalizado",
      },
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "B2" },
      { name: "Alemán", level: "B1" },
    ],
  },
  skills: {
    title: "Habilidades",
    groups: [
      {
        label: "Datos & IA",
        items: ["Python",  "Databricks","Machine Learning", "MLOps", "Weka", "KNIME", "Numpy", "Pandas", "Matplotlib",
          "Scikit-learn", "XGBoost","PyTorch", "TensorFlow", "Streamlit", "Copilot Studio"
        ],
      },
      {
        label: "Backend & Lenguajes",
        items: ["Node.js", "Java", "Spring Boot", "Kotlin", "TypeScript", "SQL", "NoSQL", "REST APIs", "Firebase","MongoDB"],
      },
      {
        label: "Frontend",
        items: ["React", "Angular", "UI/UX & Web Design", "Figma", "Claude Design", "Three.js", "Vite"],
      },
      {
        label: "Cloud & DevOps",
        items: ["AWS", "Azure", "Terraform", "Docker", "Linux", "Git", "Firebase", "GoogleCloud"],
      },
      {
        label: "Datos & BI",
        items: ["Power BI", "Tableau", "Excel/VBA", "Oracle", "Power Query", "Fabric"],
      },
      {
        label: "Automatización & Otros",
        items: ["SharePoint Framework", "Power Automate", "n8n", "Firebase", "Trello", "Godot"],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    subtitle: "Una selección de trabajos y proyectos en los que he estado involucrado.",
    items: [
      {
        title: "Minería Descriptiva: Clustering sobre música y salud mental",
        description:
          "Modelo descriptivo tipo clustering para segmentar perfiles de usuarios según sus hábitos de escucha, géneros musicales preferidos y niveles autopercibidos de salud mental.",
        link: "https://mineria-tau.vercel.app/",
        tags: ["Python", "Pandas", "Matplotlib", "ydata-profiling", "React", "TypeScript"],
      },
      {
        title: "Plataforma de Teoría y Documentación sobre Minería de Datos",
        description:
          "Notebooks interactivos y snippets para aprender y practicar minería de datos (descriptiva y predictiva) con diferentes métodos en Python y diversas librerías, con un frontend en React y TypeScript.",
        link: "https://mineria-tau.vercel.app/",
        tags: ["Python", "Pandas", "Matplotlib", "ydata-profiling", "React", "TypeScript"],
      },
      {
        title: "Detección de emociones en video",
        description:
          "Modelo de machine learning para detección de emociones en video mediante técnicas de visión por computadora, aplicado como proyecto académico de IA.",
        link: "https://drive.google.com/file/d/16jgxSFztj9g5T6OS_sZDS4o-EceaEUIl/view?usp=sharing",
        tags: ["Python", "Machine Learning", "Computer Vision", "MLOps"],
      },
      {
        title: "Espacio virtual 3D artístico",
        description:
          "Espacio virtual 3D construido junto a estudiantes de Licenciatura en Artes Plásticas sobre el papel de la IA en la experiencia de una obra. Cuenta con un diseño artístico y minimalista desarrollado con React, Three.js y Vite, desplegado en Vercel.",
        link: "https://belen-brown.vercel.app/",
        tags: ["TypeScript", "React", "Three.js", "Vite", "Vercel"],
      },
      {
        title: "Automatización ETL & RPA en Databricks (Privado)",
        description:
          "Procesos ETL y automatizaciones (RPA) sobre Databricks para optimizar flujos de trabajo internos, complementados con tableros de seguimiento en Power BI.",
        link: "",
        tags: ["Databricks", "RPA", "Power BI", "Python"],
      },
      {
        title: "Plataforma de evaluación de proveedores (Privado)",
        description:
          "Liderazgo del backend de una plataforma de evaluación de proveedores bajo normativa ICONTEC, con API REST en Spring Boot (Java) y MySQL.",
        link: "",
        tags: ["Spring Boot", "Java", "MySQL", "REST API"],
      },
      {
        title: "Portal de visualización de datos IoT (Privado)",
        description:
          "Portal de visualización de datos IoT para campus universitario, con captura de datos mediante sensores en PlatformIO y un dashboard en tiempo real construido con Streamlit.",
        link: "",
        tags: ["PlatformIO", "Streamlit", "IoT", "AWS", "Docker", "Python"],
      },
    ],
  },
  contact: {
    title: "Contacto",
    text: "¿Tienes un proyecto en mente o quieres conversar? Escríbeme, con gusto respondo.",
    email: "santiagoxgallego@gmail.com",
  },
  footer: {
    rights: "Contactame si quiers trabajar conmigo",
    builtWith: "Hecho con React, Three.js y Typescript",
  },
};

const en: SiteContent = {
  meta: { title: "Santiago Gallego Henao — Portfolio" },
  nav: {
    about: "About",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    kicker: "Hi, I'm",
    name: "Santiago Gallego Henao",
    roles: [
      "Systems Engineer",
      "Data Analyst",
      "MLOps",
      "Backend Development",
      "Cloud",
      "Process Automation",
    ],
    location: "Medellín, Colombia",
    ctaPrimary: "Download CV",
    ctaSecondary: "View experience",
    scrollHint: "Scroll",
    photoAlt: "Photo of Santiago Gallego Henao",
  },
  about: {
    title: "About me",
    summary:
      "Systems and Computer Engineer with hands-on experience in data mining and analytics, machine learning, backend and frontend development, and cloud infrastructure, automation and RPA using Python and Databricks. Strengths include analytical thinking, fast adaptation to new technologies, end-to-end project management, and the ability to work across the full stack, from data pipelines to production deployments. A creative person with a strong drive for continuous learning and a distinctive approach to every project.",
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        role: "Systems Engineer",
        company: "ISA",
        period: "January 2026 — Present",
        location: "Medellín",
        bullets: [
          "Designed and executed ETL processes and RPA automations on Databricks to optimize workflows.",
          "Built Power BI dashboards and reports to support data-driven decision-making.",
          "Created AI agents with Copilot Studio to automate internal business processes.",
          "Developed solutions on SharePoint Framework (SPFx) integrated with the Microsoft 365 tenant.",
          "Administered and managed cloud services within the corporate Microsoft tenant.",
        ],
        tech: ["Databricks", "Power BI", "Copilot Studio", "SharePoint Framework", "Microsoft Azure", "RPA", "ETL"],
      },
      {
        role: "Backend Developer",
        company: "Imaginar App",
        period: "January 2023 — Present",
        location: "Medellín",
        bullets: [
          "Developed and maintained REST APIs with Node.js.",
          "Managed cloud services and infrastructure using AWS.",
          "Integrated and orchestrated microservices and distributed systems.",
          "Containerized and deployed applications with Docker.",
        ],
        tech: ["Node.js", "AWS", "Docker", "REST APIs"],
      },
      {
        role: "Academic Projects — Systems Engineering Student",
        company: "Universidad Pontificia Bolivariana",
        period: "January 2021 — Present",
        location: "Medellín",
        bullets: [
          "Implemented supervised and unsupervised machine learning models in Python, Weka, and KNIME for predictive and descriptive data mining.",
          "Developed ML models for emotion detection in video using computer vision techniques.",
          "Led backend development of a supplier evaluation platform under ICONTEC regulation — REST API with Spring Boot (Java) and MySQL — in collaboration with UPB's CTIC.",
          "Built an IoT data visualization portal for the university campus using PlatformIO and Streamlit.",
          "Deployed cloud-based social platforms using multiple architecture patterns with Node.js, React, TypeScript, and Firebase.",
          "Managed AWS services for application deployment and distributed systems orchestration with Docker.",
        ],
        tech: [
          "Python",
          "Weka",
          "KNIME",
          "Spring Boot",
          "Java",
          "MySQL",
          "Node.js",
          "React",
          "TypeScript",
          "Firebase",
          "Streamlit",
          "AWS",
          "Docker",
          "PlatformIO",
          "Angular",
        ],
      },
    ],
  },
  education: {
    title: "Education",
    studies: [
      {
        degree: "M.Sc. in Data Science and Artificial Intelligence",
        school: "Universidad Pontificia Bolivariana",
        period: "January 2026 — Present",
        status: "In progress — 1st semester",
      },
      {
        degree: "B.Sc. in Systems and Computer Engineering",
        school: "Universidad Pontificia Bolivariana",
        period: "January 2021 — January 2026",
        status: "In progress — 9th semester",
      },
      {
        degree: "High School Diploma",
        school: "Colegio Corazonista",
        period: "January 2009 — January 2020",
        status: "Completed",
      },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "B2" },
      { name: "German", level: "B1" },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        label: "Data & AI",
        items: ["Python",  "Databricks","Machine Learning", "MLOps", "Weka", "KNIME", "Numpy", "Pandas", "Matplotlib",
          "Scikit-learn", "XGBoost","PyTorch", "TensorFlow", "Streamlit", "Copilot Studio"
        ],
      },
      {
        label: "Backend & Languages",
        items: ["Node.js", "Java", "Spring Boot", "Kotlin", "TypeScript", "SQL", "NoSQL", "REST APIs", "Firebase","MongoDB"],
      },
      {
        label: "Frontend",
        items: ["React", "Angular", "UI/UX & Web Design", "Figma", "Claude Design","Three.js", "Vite"],
      },
      {
        label: "Cloud & DevOps",
        items: ["AWS", "Azure", "Terraform", "Docker", "Linux", "Git", "Firebase", "GoogleCloud"],
      },
      {
        label: "Data & BI",
        items: ["Power BI", "Tableau", "Excel/VBA", "Oracle","Power Query", "Fabric"],
      },
      {
        label: "Automation & Others",
        items: ["SharePoint Framework", "Power Automate", "n8n", "Firebase", "Trello", "Godot"],
      },
    ],
  },
  projects: {
    title: "Projects",
    subtitle: "A selection of work and projects I've been involved in.",
    items: [
      {
        title: "Descriptive Data Mining: Clustering Music & Mental Health",
        description:
          "Descriptive clustering model designed to segment user profiles based on listening habits, preferred music genres, and self-perceived mental health levels.",
        link: "https://mineria-tau.vercel.app/",
        tags: ["Python", "Pandas", "Matplotlib", "ydata-profiling", "React", "TypeScript"],
      },
      {
        title: "Data Mining Theory & Documentation Platform",
        description:
          "Interactive notebooks and code snippets to learn and practice data mining (descriptive and predictive) using various Python techniques and libraries, built with a React and TypeScript frontend.",
        link: "https://mineria-tau.vercel.app/",
        tags: ["Python", "Pandas", "Matplotlib", "ydata-profiling", "React", "TypeScript"],
      },
      {
        title: "Video Emotion Detection",
        description:
          "Machine learning model for emotion detection in video using computer vision techniques, developed as an academic AI project.",
        link: "https://drive.google.com/file/d/16jgxSFztj9g5T6OS_sZDS4o-EceaEUIl/view?usp=sharing",
        tags: ["Python", "Machine Learning", "Computer Vision", "MLOps"],
      },
      {
        title: "Artistic 3D Virtual Space",
        description:
          "3D virtual space developed with Fine Arts students exploring the role of AI in the artwork experience. Features a minimalist artistic design built with React, Three.js, and Vite, deployed on Vercel.",
        link: "https://belen-brown.vercel.app/",
        tags: ["TypeScript", "React", "Three.js", "Vite", "Vercel"],
      },
      {
        title: "ETL & RPA Automation on Databricks (Private)",
        description:
          "ETL processes and RPA automations built on Databricks to optimize internal workflows, integrated with tracking dashboards in Power BI.",
        link: "",
        tags: ["Databricks", "RPA", "Power BI", "Python"],
      },
      {
        title: "Vendor Evaluation Platform (Private)",
        description:
          "Backend lead for a vendor evaluation platform compliant with ICONTEC standards, featuring a REST API built with Spring Boot (Java) and MySQL.",
        link: "",
        tags: ["Spring Boot", "Java", "MySQL", "REST API"],
      },
      {
        title: "IoT Data Visualization Portal (Private)",
        description:
          "IoT data visualization portal for a university campus, integrating PlatformIO sensors with a real-time dashboard built using Streamlit.",
        link: "",
        tags: ["PlatformIO", "Streamlit", "IoT", "AWS", "Docker", "Python"],
      },
    ],
  },
  contact: {
    title: "Contact",
    text: "Have a project in mind or just want to chat? Reach out, I'd love to hear from you.",
    email: "santiagoxgallego@gmail.com",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with React, Three.js and a lot of coffee.",
  },
};

export const content: Record<"es" | "en", SiteContent> = { es, en };

export const cvFiles: Record<"es" | "en", string> = {
  es: "/cv/santiago-gallego-cv-es.pdf",
  en: "/cv/santiago-gallego-cv-en.pdf",
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/santiago-gallego-henao-10026325a/",
  github: "https://github.com/mowsix",
  email: "mailto:santiagoxgallego@gmail.com",
};
