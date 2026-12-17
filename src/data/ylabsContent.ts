export type Lang = 'es' | 'en';

export const YLABS_CONTACT = {
  brand: 'Ylabs',
  founder: 'Santiago Yemes',
  email: 'sntiyms33@gmail.com',
  phoneRaw: '584147721323',
  phoneDisplay: '0414-7721323',
  locationEs: 'Puerto Ordaz, Venezuela',
  locationEn: 'Puerto Ordaz, Venezuela · Remote Worldwide',
  rospiLiveUrl: 'https://rospi-delicias-ahumadas.ylabs-studio.workers.dev/',
};

export interface EngineeringDecision {
  title: string;
  body: string;
}

export interface ProjectCaseStudy {
  id: string;
  tag: string;
  title: string;
  urlBar: string;
  summary: string;
  footnote?: string;
  image: string;
  imageAlt: string;
  liveHref?: string;
  liveLabel?: string;
  stack: string[];
  decisions: EngineeringDecision[];
}

export interface StackCategory {
  id: string;
  title: string;
  primary: string[];
  secondary: string[];
}

export interface YlabsCopy {
  nav: {
    projects: string;
    stack: string;
    contact: string;
    availability: string;
  };
  hero: {
    headline: string;
    role: string;
    pitch: string;
    emailCta: string;
    whatsappCta: string;
    scrollCta: string;
  };
  stackSection: {
    title: string;
    subtitle: string;
    categories: StackCategory[];
  };
  projectsSection: {
    title: string;
    subtitle: string;
    items: ProjectCaseStudy[];
  };
  closing: {
    title: string;
    subtitle: string;
    emailBtn: string;
    whatsappBtn: string;
    copyEmail: string;
    copied: string;
  };
  footer: {
    rightNote: string;
  };
}

export const YLABS_CONTENT: Record<Lang, YlabsCopy> = {
  es: {
    nav: {
      projects: 'Proyectos',
      stack: 'Stack',
      contact: 'Contacto',
      availability: 'Disponible para proyectos',
    },
    hero: {
      headline: 'Desarrollo web y sistemas a medida.',
      role: 'Ylabs · Santiago Yemes — Puerto Ordaz, Venezuela',
      pitch:
        'Diseño y programo sitios web rápidos, sistemas clínicos offline/online, CRMs en la nube y herramientas de ingeniería enfocadas en resolver operación real sin plantillas genéricas.',
      emailCta: 'Escribir por correo',
      whatsappCta: 'WhatsApp 0414-7721323',
      scrollCta: 'Explorar proyectos',
    },
    stackSection: {
      title: 'Con qué trabajo',
      subtitle:
        'Herramientas enfocadas en velocidad de carga, mantenimiento limpio y funcionamiento confiable tanto en la nube como en entornos locales.',
      categories: [
        {
          id: 'frontend',
          title: 'Web & Frontend',
          primary: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
          secondary: ['HTML5 / CSS3', 'Astro', 'Animaciones Web', 'Responsive Mobile'],
        },
        {
          id: 'systems',
          title: 'Sistemas & Datos',
          primary: ['Arquitectura Local + Online', 'Node.js', 'APIs REST'],
          secondary: ['Facturación Dual USD/Bs', 'CRMs a medida', 'Exportación Excel', 'SQLite / Cloud Sync'],
        },
        {
          id: 'cloud',
          title: 'Despliegue & Edge',
          primary: ['Cloudflare Workers', 'Cloudflare Pages', 'GitHub'],
          secondary: ['Dominios & DNS', 'Optimización WebP', 'SEO Técnico'],
        },
        {
          id: 'engineering',
          title: 'Ingeniería & Robótica',
          primary: ['Arduino / C++', 'Control PID', 'JavaScript'],
          secondary: ['Simulación de Sensores', 'Cálculo de Rutas', 'Automatización'],
        },
      ],
    },
    projectsSection: {
      title: 'Proyectos reales en producción',
      subtitle:
        'Cuatro sistemas y webs construidos desde necesidades concretas: bioanálisis clínico, marca gastronómica, gestión comercial de leads y simulación robótica.',
      items: [
        {
          id: 'lislab',
          tag: 'Proyecto Ylabs · Bioanálisis & Salud',
          title: 'LISLAB — Sistema Integral de Laboratorio Clínico',
          urlBar: 'lislab.local · modo híbrido local + online',
          summary:
            'Plataforma web de gestión para laboratorios de bioanálisis desarrollada bajo la marca Ylabs. Diseñada para trabajar tanto de manera local sin interrupciones por internet como en línea, centralizando todo el ciclo clínico y administrativo.',
          image: './projects/lislab-bioanalisis.webp',
          imageAlt: 'Panel principal de LISLAB mostrando órdenes del día, resultados pendientes, pacientes y facturación dual',
          stack: ['Local + Online', 'Gestión Clínica', 'Facturación USD / Bs', 'Módulos de Caja'],
          decisions: [
            {
              title: 'Operación híbrida local y online',
              body: 'El laboratorio puede registrar pacientes, emitir órdenes y consultar resultados incluso sin conexión estable, sincronizando cuando hay red.',
            },
            {
              title: 'Ciclo clínico completo',
              body: 'Módulos dedicados para Pacientes, Catálogo de pruebas, Gestión de órdenes, Resultados, Historial clínico y control por bioanalista en turno.',
            },
            {
              title: 'Facturación y caja en tiempo real',
              body: 'Resumen diario automático en USD y Bolívares, control de órdenes entregadas y buscador inmediato por paciente o número de orden.',
            },
            {
              title: 'Interfaz rápida para mostrador',
              body: 'Modo claro/oscuro, accesos directos y lectura limpia de KPIs diarios para evitar errores en horas pico de atención.',
            },
          ],
        },
        {
          id: 'rospi',
          tag: 'Web Editorial · Comercio & Gastronomía',
          title: 'ROSPI Delicias Ahumadas',
          urlBar: 'rospi-delicias-ahumadas · catálogo web',
          summary:
            'Sitio web editorial de alto impacto visual para una marca artesanal de ahumados en Puerto Ordaz. Construido para resaltar sus dos cortes estrella con fotografía cuidada, vitrina interactiva 3D al hacer scroll y cierre directo por WhatsApp.',
          image: './projects/rospi-preview.webp',
          imageAlt: 'Página principal de ROSPI Delicias Ahumadas mostrando el titular Del humo a tu mesa y cortes artesanales',
          liveHref: YLABS_CONTACT.rospiLiveUrl,
          liveLabel: 'Ver web en vivo',
          stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion 3D'],
          decisions: [
            {
              title: 'Vitrina 3D controlada por scroll',
              body: 'Escenario fijo vertical con tres puntos de navegación donde cada producto gira suavemente y desemboca en su presentación con vino.',
            },
            {
              title: 'Proceso artesanal interactivo',
              body: 'Carrusel horizontal de tarjetas amplias deslizable con ratón o tacto para narrar el curado y ahumado sin sobrecargar la vista.',
            },
            {
              title: 'Prueba social real de restaurantes',
              body: 'Tres filas animadas con más de 20 hoteles, restaurantes y aliados comerciales que compran a la marca en Guayana, Lecherías y Caracas.',
            },
            {
              title: 'Conversión directa sin fricción',
              body: 'Cada botón de producto genera un mensaje personalizado listo para enviar al WhatsApp comercial en un toque.',
            },
          ],
        },
        {
          id: 'leadflow',
          tag: 'Web App · Ventas & Seguimiento',
          title: 'LeadFlow Coach — CRM de Gestión de Leads',
          urlBar: 'leadflow-crm · nube sincronizada',
          summary:
            'Aplicación web de seguimiento comercial diseñada para equipos y coaches que manejan alto volumen de prospectos. Centraliza agenda del día, recordatorios prioritarios y contacto inmediato por WhatsApp.',
          footnote:
            'Nota de privacidad: los nombres y teléfonos de clientes reales fueron difuminados en la captura.',
          image: './projects/leadflow-crm.webp',
          imageAlt: 'Panel principal de LeadFlow Coach mostrando métricas de agenda, alertas y recordatorios prioritarios',
          stack: ['React', 'Cloud Sync', 'Alertas 10m', 'WhatsApp Workflow'],
          decisions: [
            {
              title: 'Detección automática de vencidos',
              body: 'Banner de alerta inmediata cuando pasan citas agendadas sin confirmar contacto, evitando perder oportunidades calientes.',
            },
            {
              title: 'Embudo diario en una vista',
              body: 'Tarjetas claras para Agenda de hoy, Por agendar, Recordatorios prioritarios, Lista mensual, Decididos y Contactados.',
            },
            {
              title: 'Acciones de 1 clic en cada tarjeta',
              body: 'Botones directos para abrir WhatsApp, reagendar horario o marcar "Ya hablamos" sin navegar múltiples pantallas.',
            },
            {
              title: 'Respaldo y sincronización',
              body: 'Indicador de nube sincronizada, alertas tempranas de 10 minutos y exportación rápida de respaldo.',
            },
          ],
        },
        {
          id: 'robot-sim',
          tag: 'Ingeniería & Robótica · PID',
          title: 'Simulador de Robot Seguidor de Línea (PID & Rutas)',
          urlBar: 'lfr-pid-sim · programación propia',
          summary:
            'Entorno de simulación y ajuste de algoritmos para robots seguidores de línea de competición. Basado en una plataforma abierta ya existente y desarrollado a medida gracias a programación propia para pruebas de PID, pistas discontinuas y planificación de rutas.',
          footnote:
            'Basado en una plataforma abierta ya hecha y extendido con programación propia. La captura muestra un código PID y un prototipo de robot demostrativos para resguardar la configuración real de competición.',
          image: './projects/robot-sim.webp',
          imageAlt: 'Simulador de robot seguidor de línea sobre pista oval con controles de velocidad y cálculo de rutas',
          stack: ['Arduino / C++', 'Algoritmo PID 6 Sensores', 'JavaScript', 'Cálculo de Rutas'],
          decisions: [
            {
              title: 'Extensión sobre base abierta',
              body: 'Aproveché un simulador base existente y programé encima la lógica personalizada de competición, telemetría y generador propio.',
            },
            {
              title: 'Control PID y líneas discontinuas',
              body: 'Implementación y ajuste fino de constantes Kp, Ki y Kd para 6 sensores con detección de intersecciones y cruce recto de huecos.',
            },
            {
              title: 'Velocidad paso a paso',
              body: 'Pruebas desde cámara lenta (0.1x) hasta 4x para validar estabilidad en curvas cerradas antes de cargar el sketch al robot físico.',
            },
            {
              title: 'Módulo de rutas integrado',
              body: 'Herramientas propias en barra superior para calcular rutas y validar recorridos completos en consola.',
            },
          ],
        },
      ],
    },
    closing: {
      title: '¿Tienes una web o sistema en mente?',
      subtitle:
        'Escríbeme directo con tu idea o negocio y te respondo con una propuesta clara, rápida y hecha a medida.',
      emailBtn: 'Enviar correo',
      whatsappBtn: 'Escribir por WhatsApp',
      copyEmail: 'Copiar correo',
      copied: 'Correo copiado',
    },
    footer: {
      rightNote: 'Diseño web, sistemas locales/online e ingeniería de software',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      stack: 'Stack',
      contact: 'Contact',
      availability: 'Available for projects',
    },
    hero: {
      headline: 'Custom web experiences & software systems.',
      role: 'Ylabs · Santiago Yemes — Puerto Ordaz, Venezuela',
      pitch:
        'I design and engineer fast websites, hybrid offline/online clinical software, sales CRMs, and robotics simulation tools built around real operations — never generic templates.',
      emailCta: 'Email me',
      whatsappCta: 'WhatsApp +58 414-7721323',
      scrollCta: 'View projects',
    },
    stackSection: {
      title: 'What I work with',
      subtitle:
        'A focused toolset chosen for speed, maintainability, and reliable execution both on the edge and in local offline environments.',
      categories: [
        {
          id: 'frontend',
          title: 'Web & Frontend',
          primary: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
          secondary: ['HTML5 / CSS3', 'Astro', 'Web Motion', 'Mobile-First UI'],
        },
        {
          id: 'systems',
          title: 'Systems & Data',
          primary: ['Offline + Online Sync', 'Node.js', 'REST APIs'],
          secondary: ['Dual-Currency Billing', 'Custom CRMs', 'Excel Automation', 'SQLite / Cloud'],
        },
        {
          id: 'cloud',
          title: 'Cloud & Edge',
          primary: ['Cloudflare Workers', 'Cloudflare Pages', 'GitHub'],
          secondary: ['Domains & DNS', 'WebP Optimization', 'Technical SEO'],
        },
        {
          id: 'engineering',
          title: 'Engineering & Robotics',
          primary: ['Arduino / C++', 'PID Control', 'JavaScript'],
          secondary: ['Sensor Simulation', 'Route Calculation', 'Automation'],
        },
      ],
    },
    projectsSection: {
      title: 'Shipped projects',
      subtitle:
        'Four real-world websites and software systems covering clinical lab operations, artisanal food commerce, lead management, and robotics.',
      items: [
        {
          id: 'lislab',
          tag: 'Ylabs Product · Clinical Bioanalysis',
          title: 'LISLAB — Clinical Laboratory Management System',
          urlBar: 'lislab.local · hybrid offline + online mode',
          summary:
            'End-to-end clinical bioanalysis platform built under Ylabs. Engineered to operate seamlessly both locally offline and online, managing patient registration, test catalogs, dual-currency billing, cash desk, orders, and lab results.',
          image: './projects/lislab-bioanalisis.webp',
          imageAlt: 'LISLAB clinical dashboard showing daily orders, pending results, patients and billing',
          stack: ['Local + Online', 'Clinical Workflow', 'USD / Bs Billing', 'Cash Desk'],
          decisions: [
            {
              title: 'Hybrid local & cloud execution',
              body: 'Labs keep registering patients, issuing orders, and reviewing results even without stable internet, syncing when online.',
            },
            {
              title: 'Complete lab workflow',
              body: 'Dedicated modules for Patients, Test Catalog, Order Management, Results, Medical History, and On-Duty Bioanalysts.',
            },
            {
              title: 'Live dual-currency billing',
              body: 'Instant daily revenue totals in USD and local currency alongside real-time order completion tracking.',
            },
            {
              title: 'Front-desk speed',
              body: 'Fast patient/order lookup, light/dark toggle, and clear KPI cards built for busy clinical reception.',
            },
          ],
        },
        {
          id: 'rospi',
          tag: 'Editorial Web · Artisanal Food Brand',
          title: 'ROSPI Delicias Ahumadas',
          urlBar: 'rospi-delicias-ahumadas · web catalog',
          summary:
            'High-craft dark editorial website for an artisanal wood-smoked deli brand. Built to showcase flagship cuts with a scroll-driven 3D turntable stage, horizontal craft gallery, restaurant partner marquee, and instant WhatsApp ordering.',
          image: './projects/rospi-preview.webp',
          imageAlt: 'ROSPI Delicias Ahumadas homepage hero featuring artisanal smoked Lau Lau cuts and WhatsApp ordering',
          liveHref: YLABS_CONTACT.rospiLiveUrl,
          liveLabel: 'Open live site',
          stack: ['React', 'TypeScript', 'Tailwind CSS', '3D Motion'],
          decisions: [
            {
              title: 'Scroll-driven 3D turntable',
              body: 'Sticky vertical stage with 3 milestone markers where each product orbits smoothly and resolves into its wine pairing.',
            },
            {
              title: 'Horizontal process carousel',
              body: 'Oversized swipeable cards with mouse drag and keyboard arrows narrating the 72-hour curing and wood-smoking craft.',
            },
            {
              title: 'Hospitality social proof',
              body: 'Three animated rows highlighting 20+ hotels, restaurants, and chefs supplied across Venezuela.',
            },
            {
              title: 'Zero-friction WhatsApp checkout',
              body: 'Every product CTA launches a tailored WhatsApp message ready to confirm availability in one tap.',
            },
          ],
        },
        {
          id: 'leadflow',
          tag: 'Web App · Sales & CRM',
          title: 'LeadFlow Coach — Leads CRM',
          urlBar: 'leadflow-crm · cloud synced',
          summary:
            'Cloud-synced CRM built for coaches and sales workflows managing daily calls and follow-ups. Surfaces overdue appointments, priority callbacks, pipeline counts, and 1-click WhatsApp outreach.',
          footnote:
            'Privacy note: real client names and phone numbers have been blurred in the screenshot.',
          image: './projects/leadflow-crm.webp',
          imageAlt: 'LeadFlow Coach CRM dashboard showing daily schedule, alerts and follow-up cards',
          stack: ['React', 'Cloud Sync', '10m Alerts', 'WhatsApp Workflow'],
          decisions: [
            {
              title: 'Overdue lead detection',
              body: 'Automatic top alert banner catches missed scheduled calls immediately so warm prospects never slip through.',
            },
            {
              title: 'Single-screen pipeline',
              body: 'Clear KPI counters covering Today, To Schedule, Priority Reminders, Monthly List, Decided, and Contacted.',
            },
            {
              title: '1-click card actions',
              body: 'Launch WhatsApp, reschedule directly inline, or log completed calls without leaving the dashboard.',
            },
            {
              title: 'Backups & live sync',
              body: 'Live cloud sync status, 10-minute advance reminders, and instant backup exports.',
            },
          ],
        },
        {
          id: 'robot-sim',
          tag: 'Engineering & Robotics · PID',
          title: 'Line-Follower Robot Simulator (PID & Routing)',
          urlBar: 'lfr-pid-sim · custom engineering',
          summary:
            'Simulation and tuning environment for competitive line-following robots. Built on top of an existing open platform and extended through custom programming to add 6-sensor PID tuning, discontinuous-line crossing, and automated route calculation.',
          footnote:
            'Built upon an existing open platform and extended with custom programming. The preview uses a demo PID sketch and prototype chassis to keep real competition specs private.',
          image: './projects/robot-sim.webp',
          imageAlt: 'Line follower robot simulator on oval track with speed controls and route tools',
          stack: ['Arduino / C++', '6-Sensor PID', 'JavaScript', 'Route Calculation'],
          decisions: [
            {
              title: 'Custom engineering over open base',
              body: 'Extended an existing simulator foundation with custom competition logic, telemetry workflows, and route utilities.',
            },
            {
              title: 'PID & broken-line handling',
              body: 'Tuned Kp, Ki, and Kd response across 6 sensors with intersection detection and straight-line gap crossing.',
            },
            {
              title: 'Variable-speed debugging',
              body: 'Runs from 0.1x slow-motion up to 4x to verify curve stability before flashing firmware to hardware.',
            },
            {
              title: 'Integrated routing tools',
              body: 'Added dedicated toolbar utilities to compute optimal paths and inspect live console telemetry.',
            },
          ],
        },
      ],
    },
    closing: {
      title: 'Have a website or system in mind?',
      subtitle:
        'Send me a quick message with what you want to build and I will reply with a clear, tailored plan.',
      emailBtn: 'Send email',
      whatsappBtn: 'Message on WhatsApp',
      copyEmail: 'Copy email',
      copied: 'Email copied',
    },
    footer: {
      rightNote: 'Web design, offline/online systems & custom software',
    },
  },
};
