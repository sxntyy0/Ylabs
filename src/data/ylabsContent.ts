export type Lang = 'es' | 'en';

export const YLABS_CONTACT = {
  brand: 'Ylabs',
  collectiveEs: 'Estudiantes de Ing. Informática UNEG',
  collectiveEn: 'Computer Engineering Students · UNEG',
  email: 'sntiyms33@gmail.com',
  phoneRaw: '584147721323',
  phoneDisplay: '0414-7721323',
  locationEs: 'Puerto Ordaz, Estado Bolívar · UNEG',
  locationEn: 'Puerto Ordaz, Venezuela · UNEG · Remote Worldwide',
  rospiLiveUrl: 'https://rospideli.pages.dev/',
};

export interface EngineeringDecision {
  title: string;
  body: string;
}

export interface ProjectCaseStudy {
  id: string;
  indexLabel: string;
  dividerTag: string;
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

export interface TechMarqueeItem {
  id: string;
  name: string;
  group: string;
  accent: 'blue' | 'cyan' | 'emerald' | 'amber';
  icon: 'code' | 'layers' | 'cpu' | 'database' | 'globe' | 'zap' | 'terminal' | 'sparkles';
}

export interface YlabsCopy {
  nav: {
    projects: string;
    stack: string;
    contact: string;
    availability: string;
  };
  hero: {
    headlineStart: string;
    headlineAccent: string;
    role: string;
    pitch: string;
    emailCta: string;
    whatsappCta: string;
    scrollCta: string;
    metrics: Array<{ value: string; label: string }>;
    stageNodes: {
      top: string;
      right: string;
      bottom: string;
      left: string;
      status: string;
    };
  };
  stackSection: {
    title: string;
    subtitle: string;
    badgeCount: string;
    rows: [TechMarqueeItem[], TechMarqueeItem[], TechMarqueeItem[]];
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
    leftNote: string;
    rightNote: string;
  };
}

export const YLABS_CONTENT: Record<Lang, YlabsCopy> = {
  es: {
    nav: {
      projects: 'Proyectos',
      stack: 'Tecnologías',
      contact: 'Contacto',
      availability: 'Disponibles para proyectos',
    },
    hero: {
      headlineStart: 'Desarrollo web y ',
      headlineAccent: 'sistemas con movimiento.',
      role: 'Ylabs · Estudiantes de Ing. Informática UNEG — Puerto Ordaz',
      pitch:
        'Diseñamos y programamos sitios web dinámicos, sistemas clínicos offline/online, CRMs en la nube y herramientas de robótica pensadas para resolver operación real sin plantillas genéricas.',
      emailCta: 'Escribir por correo',
      whatsappCta: 'WhatsApp 0414-7721323',
      scrollCta: 'Ver proyectos',
      metrics: [
        { value: '04', label: 'Sistemas reales' },
        { value: '60fps', label: 'Motion fluido' },
        { value: '24/7', label: 'Local + Online' },
      ],
      stageNodes: {
        top: 'Web & Motion',
        right: 'Local + Nube',
        bottom: 'Robótica PID',
        left: 'CRM & Datos',
        status: 'UNEG · Ingeniería Activa',
      },
    },
    stackSection: {
      title: 'Con qué trabajamos',
      subtitle:
        'Un ecosistema técnico elegido para construir webs rápidas con animaciones fluidas, software clínico híbrido y sistemas de control confiables.',
      badgeCount: '24 tecnologías y disciplinas',
      rows: [
        [
          { id: 'react', name: 'React 19', group: 'Frontend', accent: 'blue', icon: 'code' },
          { id: 'ts', name: 'TypeScript', group: 'Tipado estricto', accent: 'cyan', icon: 'terminal' },
          { id: 'tailwind', name: 'Tailwind CSS', group: 'Estilos UI', accent: 'cyan', icon: 'layers' },
          { id: 'motion', name: 'Motion Graphics Web', group: '60fps GPU', accent: 'blue', icon: 'sparkles' },
          { id: 'vite', name: 'Vite', group: 'Build rápido', accent: 'amber', icon: 'zap' },
          { id: 'html5', name: 'HTML5 / CSS3', group: 'Estándar web', accent: 'blue', icon: 'globe' },
          { id: 'responsive', name: 'Diseño Mobile-First', group: 'Adaptativo', accent: 'emerald', icon: 'layers' },
          { id: 'micro', name: 'Micro-interacciones', group: 'UX Táctil', accent: 'cyan', icon: 'sparkles' },
        ],
        [
          { id: 'hybrid', name: 'Arquitectura Local + Online', group: 'Sin cortes', accent: 'emerald', icon: 'database' },
          { id: 'node', name: 'Node.js', group: 'Backend', accent: 'emerald', icon: 'terminal' },
          { id: 'rest', name: 'APIs REST', group: 'Integraciones', accent: 'blue', icon: 'globe' },
          { id: 'billing', name: 'Facturación Dual USD / Bs', group: 'Finanzas', accent: 'amber', icon: 'zap' },
          { id: 'crm', name: 'CRMs a medida', group: 'Ventas', accent: 'blue', icon: 'layers' },
          { id: 'sqlite', name: 'SQLite & Cloud Sync', group: 'Persistencia', accent: 'cyan', icon: 'database' },
          { id: 'excel', name: 'Automatización Excel', group: 'Reportes', accent: 'emerald', icon: 'terminal' },
          { id: 'wa', name: 'Flujos WhatsApp', group: 'Conversión', accent: 'emerald', icon: 'zap' },
        ],
        [
          { id: 'arduino', name: 'Arduino / C++', group: 'Embebidos', accent: 'cyan', icon: 'cpu' },
          { id: 'pid', name: 'Control PID', group: 'Robótica', accent: 'amber', icon: 'cpu' },
          { id: 'routes', name: 'Cálculo de Rutas', group: 'Algoritmos', accent: 'blue', icon: 'zap' },
          { id: 'sensors', name: 'Simulación de Sensores', group: 'Telemetría', accent: 'cyan', icon: 'sparkles' },
          { id: 'js', name: 'JavaScript ES2025', group: 'Motor lógico', accent: 'amber', icon: 'code' },
          { id: 'gh', name: 'Git & GitHub Actions', group: 'CI / CD', accent: 'blue', icon: 'terminal' },
          { id: 'webp', name: 'Optimización WebP', group: 'Rendimiento', accent: 'emerald', icon: 'zap' },
          { id: 'seo', name: 'SEO Técnico & Velocidad', group: 'Core Web Vitals', accent: 'blue', icon: 'globe' },
        ],
      ],
    },
    projectsSection: {
      title: 'Proyectos reales que hemos construido',
      subtitle:
        'Cuatro soluciones diseñadas desde problemas concretos: bioanálisis clínico híbrido, comercio gastronómico animado, CRM comercial y simulación robótica.',
      items: [
        {
          id: 'lislab',
          indexLabel: '01',
          dividerTag: 'BIOANÁLISIS & SALUD',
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
          indexLabel: '02',
          dividerTag: 'WEB GASTRONÓMICA',
          tag: 'Web Editorial · Comercio & Gastronomía',
          title: 'ROSPI Delicias Ahumadas',
          urlBar: 'rospideli.pages.dev',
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
          indexLabel: '03',
          dividerTag: 'CRM & VENTAS',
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
          indexLabel: '04',
          dividerTag: 'ROBÓTICA & PID',
          tag: 'Ingeniería & Robótica · PID',
          title: 'Simulador de Robot Seguidor de Línea (PID & Rutas)',
          urlBar: 'lfr-pid-sim · programación propia',
          summary:
            'Entorno de simulación y ajuste de algoritmos para robots seguidores de línea de competición. Basado en una plataforma abierta ya existente y desarrollado a medida gracias a programación propia para pruebas de PID, pistas discontinuas y planificación de rutas.',
          footnote:
            'Basado en una plataforma abierta ya hecha y extendido con programación propia. La captura muestra un código PID y un prototipo de robot demostrativos para resguardar la configuración real de competición.',
          image: './projects/robot-sim.webp',
          imageAlt: 'Simulador de robot seguidor de línea sobre pista oval con controles de velocidad y cálculo de rutas',
          stack: ['Arduino / C++', 'Algoritmo PID 8 Sensores', 'JavaScript', 'Cálculo de Rutas'],
          decisions: [
            {
              title: 'Extensión sobre base abierta',
              body: 'Aprovechamos un simulador base existente y programamos encima la lógica personalizada de competición, telemetría y generador propio.',
            },
            {
              title: 'Control PID y líneas discontinuas',
              body: 'Implementación y ajuste fino de constantes Kp, Ki y Kd para arreglo de sensores con detección de intersecciones y cruce recto de huecos.',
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
        'Escríbenos con tu idea o negocio y te respondemos con una propuesta clara, rápida y hecha a medida.',
      emailBtn: 'Enviar correo',
      whatsappBtn: 'Escribir por WhatsApp',
      copyEmail: 'Copiar correo',
      copied: 'Correo copiado',
    },
    footer: {
      leftNote: '© 2026 Ylabs · Estudiantes de Ing. Informática UNEG',
      rightNote: 'Diseño web, motion graphics, sistemas locales/online e ingeniería',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      stack: 'Tech Stack',
      contact: 'Contact',
      availability: 'Available for projects',
    },
    hero: {
      headlineStart: 'Custom web & ',
      headlineAccent: 'systems in motion.',
      role: 'Ylabs · Computer Engineering Students (UNEG) — Puerto Ordaz',
      pitch:
        'We design and engineer dynamic websites with fluid motion graphics, hybrid offline/online clinical software, cloud CRMs, and robotics tools built around real operations — never generic templates.',
      emailCta: 'Email us',
      whatsappCta: 'WhatsApp +58 414-7721323',
      scrollCta: 'Explore work',
      metrics: [
        { value: '04', label: 'Shipped systems' },
        { value: '60fps', label: 'Fluid motion' },
        { value: '24/7', label: 'Local + Online' },
      ],
      stageNodes: {
        top: 'Web & Motion',
        right: 'Local + Cloud',
        bottom: 'PID Robotics',
        left: 'CRM & Data',
        status: 'UNEG · Engineering Studio',
      },
    },
    stackSection: {
      title: 'What we build with',
      subtitle:
        'A focused engineering toolset chosen for fluid motion, instant loading, hybrid offline/online clinical systems, and reliable control software.',
      badgeCount: '24 tools & disciplines',
      rows: [
        [
          { id: 'react', name: 'React 19', group: 'Frontend', accent: 'blue', icon: 'code' },
          { id: 'ts', name: 'TypeScript', group: 'Strict types', accent: 'cyan', icon: 'terminal' },
          { id: 'tailwind', name: 'Tailwind CSS', group: 'UI Systems', accent: 'cyan', icon: 'layers' },
          { id: 'motion', name: 'Web Motion Graphics', group: '60fps GPU', accent: 'blue', icon: 'sparkles' },
          { id: 'vite', name: 'Vite', group: 'Fast build', accent: 'amber', icon: 'zap' },
          { id: 'html5', name: 'HTML5 / CSS3', group: 'Web standards', accent: 'blue', icon: 'globe' },
          { id: 'responsive', name: 'Mobile-First UI', group: 'Responsive', accent: 'emerald', icon: 'layers' },
          { id: 'micro', name: 'Micro-interactions', group: 'Tactile UX', accent: 'cyan', icon: 'sparkles' },
        ],
        [
          { id: 'hybrid', name: 'Offline + Online Sync', group: 'Resilient', accent: 'emerald', icon: 'database' },
          { id: 'node', name: 'Node.js', group: 'Backend', accent: 'emerald', icon: 'terminal' },
          { id: 'rest', name: 'REST APIs', group: 'Integrations', accent: 'blue', icon: 'globe' },
          { id: 'billing', name: 'Dual-Currency Billing', group: 'Finance', accent: 'amber', icon: 'zap' },
          { id: 'crm', name: 'Custom Sales CRMs', group: 'Pipelines', accent: 'blue', icon: 'layers' },
          { id: 'sqlite', name: 'SQLite & Cloud Sync', group: 'Storage', accent: 'cyan', icon: 'database' },
          { id: 'excel', name: 'Excel Automation', group: 'Reporting', accent: 'emerald', icon: 'terminal' },
          { id: 'wa', name: 'WhatsApp Workflows', group: 'Conversion', accent: 'emerald', icon: 'zap' },
        ],
        [
          { id: 'arduino', name: 'Arduino / C++', group: 'Embedded', accent: 'cyan', icon: 'cpu' },
          { id: 'pid', name: 'PID Control', group: 'Robotics', accent: 'amber', icon: 'cpu' },
          { id: 'routes', name: 'Route Calculation', group: 'Algorithms', accent: 'blue', icon: 'zap' },
          { id: 'sensors', name: 'Sensor Simulation', group: 'Telemetry', accent: 'cyan', icon: 'sparkles' },
          { id: 'js', name: 'JavaScript ES2025', group: 'Runtime', accent: 'amber', icon: 'code' },
          { id: 'gh', name: 'Git & GitHub Actions', group: 'CI / CD', accent: 'blue', icon: 'terminal' },
          { id: 'webp', name: 'WebP Optimization', group: 'Performance', accent: 'emerald', icon: 'zap' },
          { id: 'seo', name: 'Technical SEO', group: 'Core Web Vitals', accent: 'blue', icon: 'globe' },
        ],
      ],
    },
    projectsSection: {
      title: 'Real projects we have shipped',
      subtitle:
        'Four real-world websites and software systems covering clinical lab operations, artisanal food commerce, lead management, and robotics.',
      items: [
        {
          id: 'lislab',
          indexLabel: '01',
          dividerTag: 'CLINICAL BIOANALYSIS',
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
          indexLabel: '02',
          dividerTag: 'CULINARY WEB',
          tag: 'Editorial Web · Artisanal Food Brand',
          title: 'ROSPI Delicias Ahumadas',
          urlBar: 'rospideli.pages.dev',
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
          indexLabel: '03',
          dividerTag: 'SALES & CRM',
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
          indexLabel: '04',
          dividerTag: 'ROBOTICS & PID',
          tag: 'Engineering & Robotics · PID',
          title: 'Line-Follower Robot Simulator (PID & Routing)',
          urlBar: 'lfr-pid-sim · custom engineering',
          summary:
            'Simulation and tuning environment for competitive line-following robots. Built on top of an existing open platform and extended through custom programming to add multi-sensor PID tuning, discontinuous-line crossing, and automated route calculation.',
          footnote:
            'Built upon an existing open platform and extended with custom programming. The preview uses a demo PID sketch and prototype chassis to keep real competition specs private.',
          image: './projects/robot-sim.webp',
          imageAlt: 'Line follower robot simulator on oval track with speed controls and route tools',
          stack: ['Arduino / C++', '8-Sensor PID', 'JavaScript', 'Route Calculation'],
          decisions: [
            {
              title: 'Custom engineering over open base',
              body: 'We extended an existing simulator foundation with custom competition logic, telemetry workflows, and route utilities.',
            },
            {
              title: 'PID & broken-line handling',
              body: 'Tuned Kp, Ki, and Kd response across sensor arrays with intersection detection and straight-line gap crossing.',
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
        'Send us a quick message with what you want to build and we will reply with a clear, tailored plan.',
      emailBtn: 'Send email',
      whatsappBtn: 'Message on WhatsApp',
      copyEmail: 'Copy email',
      copied: 'Email copied',
    },
    footer: {
      leftNote: '© 2026 Ylabs · Computer Engineering Students (UNEG)',
      rightNote: 'Web design, motion graphics, offline/online systems & engineering',
    },
  },
};
