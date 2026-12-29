/* Selector de idioma ES/EN con detección inicial y persistencia en localStorage. */
(function (App) {
  'use strict';

  var STORAGE_KEY = 'portfolio_lang';

  var DICT = {
    es: {
      'meta.title': 'Harold Castro | IA de Voz, Backend y Sistemas Web',
      'meta.description': 'Sistemas de IA de voz en producción, auditoría de llamadas, aplicaciones web con Django/FastAPI y automatización. Disponible en remoto.',

      'nav.aria': 'Principal',
      'nav.projects': 'Proyectos',
      'nav.services': 'Servicios',
      'nav.stack': 'Tecnologías',
      'nav.experience': 'Experiencia',
      'nav.hire': 'Contratar',
      'lang.aria': 'Selector de idioma',

      'photo.placeholder.aria': 'Espacio reservado para la foto de Harold Castro',
      'photo.placeholder.label': 'Tu foto<br>180 × 180 px',
      'photo.alt': 'Foto de Harold Castro',

      'hero.live': 'Disponible para empleo y proyectos en remoto',
      'hero.h1': 'Sistemas de IA, aplicaciones web y automatización que funcionan en producción.',
      'hero.p': 'Soy Harold Castro, desarrollador de software y sistemas de IA de voz en Barranquilla, Colombia, con 20 años en tecnología. Me especializo en IA aplicada, sobre todo en voz, y construyo aplicaciones web, tiendas en línea y plataformas a medida.',
      'hero.cta.projects': 'Ver proyectos',
      'hero.cta.contact': 'Hablemos',
      'hero.cta.workana': 'Perfil en Workana',

      'proc.1.title': 'Diseño',
      'proc.1.desc': 'Arquitectura y requisitos',
      'proc.2.title': 'Desarrollo',
      'proc.2.desc': 'Código y pruebas',
      'proc.3.title': 'Despliegue',
      'proc.3.desc': 'Docker y AWS',
      'proc.4.title': 'Soporte',
      'proc.4.desc': 'Monitoreo y mejoras',
      'proc.status': 'En producción',

      'facts.years': ' años',
      'facts.1.label': 'trabajando en tecnología',
      'facts.2.label': 'sistemas llevados a producción',
      'facts.3.label': 'creando sistemas de IA aplicada en producción',
      'facts.4.label': 'áreas de trabajo: IA de voz, web, tiendas en línea e infraestructura',

      'projects.h2': 'Proyectos',
      'projects.lead': 'Una selección de los proyectos más recientes que me representan, descritos por lo que hacen, sin nombres de clientes ni datos internos.',
      'projects.more': 'Ver detalle técnico',
      'vid.play': 'Reproducir el video de este proyecto',

      'p1.tag': 'IA de voz',
      'p1.h3': 'Agente de voz para ventas salientes',
      'p1.p': 'Agente de voz en tiempo real para llamadas salientes, con baja latencia, trazabilidad de audio y escalamiento validado de 15 a 30 llamadas simultáneas (hasta 100 en equipo en AWS GPU g5).',
      'p1.flow.call': 'Llamada',
      'p1.flow.voice': 'Voz',
      'p1.b1': 'Pipeline de voz a texto, modelo de lenguaje y texto a voz, con telefonía Asterisk y FreePBX.',
      'p1.b2': 'Reconocimiento de voz con NVIDIA NeMo servido con Triton, y Gemini como modelo.',
      'p1.b3': 'Prompt comprimido de unos 22.000 a unos 4.900 caracteres para reducir la latencia.',
      'p1.b4': 'RabbitMQ para que ningún audio se pierda camino a S3.',
      'p1.b5': 'Escalado de 15 a 30 llamadas simultáneas con una nueva arquitectura; en equipo, capacidad ampliada hasta 100 en instancias AWS GPU g5 con mayor VRAM y administración restringida por VPN.',
      'p1.b6': 'Auditoría de migración y de deuda técnica para decidir el camino a producción.',

      'p2.tag': 'Seguros y automatización',
      'p2.h3': 'Plataforma de certificados masivos',
      'p2.p': 'Genera certificados personalizados desde una hoja de Excel y los entrega protegidos por correo, cuidando que los datos sensibles queden expuestos el menor tiempo posible.',
      'p2.flow.encrypt': 'Cifrado',
      'p2.flow.email': 'Correo',
      'p2.b1': 'Pipeline de Excel a Word, PDF, cifrado y correo, con envío por Microsoft Graph o SMTP.',
      'p2.b2': 'Aplicación en Django y PostgreSQL, desplegada con Docker.',
      'p2.b3': 'El archivo ZIP descargado se elimina solo 10 segundos después.',
      'p2.b4': 'Borrado seguro de datos: confirmación explícita, bloqueo de operaciones críticas y aviso del riesgo de eliminaciones en cascada.',
      'p2.b5': 'Interfaz con vista previa de los certificados en PDF.',

      'p3.tag': 'Calidad y cumplimiento',
      'p3.h3': 'Auditoría de llamadas en lote',
      'p3.p': 'Revisa a escala si cada llamada de venta cumple el guion y los requisitos legales, en lugar de escucharlas una por una.',
      'p3.flow.report': 'Reporte',
      'p3.b1': 'Sistema SindyBot (desarrollado en solitario), procesando más de 150 audios por hora para evaluar cumplimiento legal y de calidad en lote.',
      'p3.b2': 'Transcripción con WhisperX y separación de vendedor y cliente con PyAnnote, sobre GPU.',
      'p3.b3': 'Evaluación del guion con Gemini y extracción de datos clave.',
      'p3.b4': 'Carga por lotes desde Excel y reportes exportables.',
      'p3.b5': 'Aplicación web en Django con dashboard, roles y trabajos de auditoría aislados por usuario.',
      'p3.b6': 'Docker, Nginx, Gunicorn y MySQL, con integración continua en GitHub Actions, HTTPS y límite de intentos de acceso.',

      'otros.h3': 'Otros trabajos',
      'otros.p': 'Además de estos tres, he entregado:',
      'otros.li1': '<strong>Tiendas en línea</strong> con WordPress y WooCommerce, PrestaShop y Magento.',
      'otros.li2': '<strong>Plataformas de aprendizaje virtual</strong> con Moodle.',
      'otros.li3': '<strong>Sitios y aplicaciones web a medida</strong> con Django y FastAPI.',
      'otros.li4': '<strong>Redes, servidores y soporte técnico</strong> para empresas y particulares.',

      'services.h2': 'Qué puedo construir para ti',
      'services.lead': 'Desde un agente de voz hasta una tienda en línea. Trabajo de forma independiente, por proyecto o por contrato.',
      'services.1.h3': 'Agentes de voz e IA',
      'services.1.p': 'Asistentes telefónicos, transcripción, auditoría de llamadas y automatización con modelos de lenguaje.',
      'services.2.h3': 'Aplicaciones web a medida',
      'services.2.p': 'Sistemas de gestión, paneles y APIs con Django y FastAPI, bases de datos MySQL o PostgreSQL.',
      'services.3.h3': 'Tiendas y plataformas',
      'services.3.p': 'Comercio electrónico con WordPress y WooCommerce, PrestaShop y Magento, y aulas virtuales con Moodle.',
      'services.4.h3': 'Infraestructura y soporte',
      'services.4.p': 'Despliegue con Docker y Nginx, servidores en AWS, redes y mantenimiento de equipos.',

      'stack.h2': 'Tecnologías',
      'stack.lead': 'Lo que uso a diario, agrupado por área.',
      'stack.1.dt': 'IA y voz',
      'stack.2.dt': 'Backend',
      'stack.2.dd': 'Python, Django, FastAPI, RabbitMQ, APIs REST',
      'stack.3.dt': 'Datos',
      'stack.4.dt': 'Infraestructura',
      'stack.5.dt': 'Web y plataformas',

      'exp.h2': 'Experiencia',
      'exp.lead': 'Trayectoria técnica entre desarrollo independiente, auditoría con IA y sistemas de voz en producción.',
      'exp.1.time': 'Mar 2025 a oct 2026',
      'exp.1.h3': 'Desarrollador (Sistemas de IA de Voz)',
      'exp.1.p': 'Compañía de Marketing y Servicios S.A.S. Diseñé y puse en producción en solitario un agente de voz con IA para ventas salientes: pipeline con NeMo, Triton, Gemini, Asterisk/FreePBX y RabbitMQ; escalado de 15 a 30 llamadas (hasta 100 en equipo en AWS GPU g5), compresión de prompt (~22.000 a ~4.900 caracteres) y auditoría de migración.',
      'exp.2.time': 'Mar 2023 a feb 2025',
      'exp.2.h3': 'Líder Digital / Desarrollador de IA',
      'exp.2.p': 'CREAMOS MARKETING LTDA. Etapa inicial en misión vía Contactamos de Colombia S.A.S. (03/2023–03/2024) y contratación directa (04/2024–02/2025). Desarrollé en solitario SindyBot (150+ audios/hora) con WhisperX, PyAnnote, Gemini, Django, Docker y GitHub Actions.',
      'exp.3.time': '2006 a hoy',
      'exp.3.h3': 'Desarrollador de software y consultor de TI independiente',
      'exp.3.p': 'Aplicaciones web a medida, tiendas en línea, plataformas Moodle, redes y soporte para clientes y proyectos propios.',

      'edu.h3': 'Educación',
      'edu.p': 'Ingeniería de Sistemas, UNIMINUTO. En curso, con grado previsto en 2027.',

      'contact.h2': '¿Tienes un proyecto en mente?',
      'contact.lead': 'Cuéntame qué necesitas y te respondo con una propuesta. Trabajo en remoto desde Colombia, en español e inglés.',
      'contact.email': 'Escríbeme por correo',
      'social.aria': 'Perfiles y repositorios',
      'social.workana.tip': 'Workana',
      'social.workana.aria': 'Perfil en Workana',
      'social.linkedin.tip': 'LinkedIn',
      'social.linkedin.aria': 'Perfil en LinkedIn',
      'social.github.tip': 'GitHub',
      'social.github.aria': 'Repositorio en GitHub',

      'footer.text': '© 2026 Harold Castro. Barranquilla, Colombia. Disponible en remoto.'
    },

    en: {
      'meta.title': 'Harold Castro | Voice AI, Backend & Web Systems',
      'meta.description': 'Production Voice AI systems, automated call auditing, Django/FastAPI web applications, and automation. Available remotely.',

      'nav.aria': 'Primary navigation',
      'nav.projects': 'Projects',
      'nav.services': 'Services',
      'nav.stack': 'Tech Stack',
      'nav.experience': 'Experience',
      'nav.hire': 'Hire Me',
      'lang.aria': 'Language selector',

      'photo.placeholder.aria': 'Placeholder for Harold Castro photo',
      'photo.placeholder.label': 'Your photo<br>180 × 180 px',
      'photo.alt': 'Photo of Harold Castro',

      'hero.live': 'Available for remote roles and projects',
      'hero.h1': 'AI systems, web applications, and automation built for production.',
      'hero.p': 'I’m Harold Castro, a Voice AI Systems & Software Developer based in Barranquilla, Colombia, with 20 years in technology. I specialize in applied AI—especially voice—and build web applications, online stores, and custom platforms.',
      'hero.cta.projects': 'View projects',
      'hero.cta.contact': 'Let’s talk',
      'hero.cta.workana': 'Workana profile',

      'proc.1.title': 'Design',
      'proc.1.desc': 'Architecture and requirements',
      'proc.2.title': 'Development',
      'proc.2.desc': 'Code and testing',
      'proc.3.title': 'Deployment',
      'proc.3.desc': 'Docker and AWS',
      'proc.4.title': 'Support',
      'proc.4.desc': 'Monitoring and improvements',
      'proc.status': 'In production',

      'facts.years': ' years',
      'facts.1.label': 'working in technology',
      'facts.2.label': 'systems shipped to production',
      'facts.3.label': 'building applied AI systems in production',
      'facts.4.label': 'focus areas: Voice AI, web, e-commerce, and infrastructure',

      'projects.h2': 'Projects',
      'projects.lead': 'A selection of my most recent representative projects, described by what they do, without client names or internal data.',
      'projects.more': 'View technical details',
      'vid.play': 'Play project video',

      'p1.tag': 'Voice AI',
      'p1.h3': 'Outbound Voice AI Agent',
      'p1.p': 'Real-time voice agent for outbound calls with low latency, audio traceability, and validated scaling from 15 to 30 concurrent calls (up to 100 as a team on AWS g5 GPU instances).',
      'p1.flow.call': 'Call',
      'p1.flow.voice': 'Voice',
      'p1.b1': 'Speech-to-text, LLM, and text-to-speech pipeline integrated with Asterisk and FreePBX telephony.',
      'p1.b2': 'Speech recognition powered by NVIDIA NeMo served via Triton, with Gemini as the LLM.',
      'p1.b3': 'Prompt compressed from ~22,000 to ~4,900 characters to reduce latency.',
      'p1.b4': 'RabbitMQ message queuing to ensure no audio recordings are lost on the way to S3.',
      'p1.b5': 'Scaled from 15 to 30 concurrent calls through a new architecture; as a team, expanded capacity up to 100 on higher-VRAM AWS g5 GPU instances with VPN-restricted administration.',
      'p1.b6': 'Migration and technical debt audit to guide the path to production.',

      'p2.tag': 'Insurance & Automation',
      'p2.h3': 'Bulk Certificate Platform',
      'p2.p': 'Generates personalized certificates from Excel spreadsheets and delivers them securely via email, minimizing sensitive data exposure.',
      'p2.flow.encrypt': 'Encryption',
      'p2.flow.email': 'Email',
      'p2.b1': 'Excel-to-Word, PDF, encryption, and email pipeline delivered through Microsoft Graph or SMTP.',
      'p2.b2': 'Django and PostgreSQL web application deployed with Docker.',
      'p2.b3': 'Downloaded ZIP files are automatically deleted after 10 seconds.',
      'p2.b4': 'Safe data deletion: explicit confirmation, critical operation locks, and cascade-deletion warnings.',
      'p2.b5': 'Web interface with live PDF certificate preview.',

      'p3.tag': 'Quality & Compliance',
      'p3.h3': 'Batch Call Auditing',
      'p3.p': 'Reviews sales calls at scale for script adherence and legal compliance instead of listening to recordings one by one.',
      'p3.flow.report': 'Report',
      'p3.b1': 'SindyBot (solely developed), processing 150+ audios/hour for batch legal and quality compliance.',
      'p3.b2': 'Transcription with WhisperX and agent/customer speaker diarization with PyAnnote on GPU.',
      'p3.b3': 'Script evaluation and key data extraction using Gemini.',
      'p3.b4': 'Batch uploads from Excel and exportable reports.',
      'p3.b5': 'Django web application with dashboard, role-based access, and per-user isolated audit jobs.',
      'p3.b6': 'Docker, Nginx, Gunicorn, and MySQL with GitHub Actions CI, HTTPS, and login rate limiting.',

      'otros.h3': 'Other Work',
      'otros.p': 'Beyond these three flagship projects, I have delivered:',
      'otros.li1': '<strong>Online stores</strong> built with WordPress/WooCommerce, PrestaShop, and Magento.',
      'otros.li2': '<strong>E-learning platforms</strong> powered by Moodle.',
      'otros.li3': '<strong>Custom websites and web apps</strong> built with Django and FastAPI.',
      'otros.li4': '<strong>Networking, servers, and IT support</strong> for businesses and individuals.',

      'services.h2': 'What I Can Build for You',
      'services.lead': 'From a Voice AI agent to an online store. I work independently, per project or on contract.',
      'services.1.h3': 'Voice AI & Agents',
      'services.1.p': 'Phone assistants, transcription, call auditing, and LLM-powered automation.',
      'services.2.h3': 'Custom Web Applications',
      'services.2.p': 'Management systems, dashboards, and APIs with Django and FastAPI backed by MySQL or PostgreSQL.',
      'services.3.h3': 'E-commerce & Platforms',
      'services.3.p': 'Online stores with WordPress/WooCommerce, PrestaShop, and Magento, plus virtual classrooms with Moodle.',
      'services.4.h3': 'Infrastructure & Support',
      'services.4.p': 'Docker and Nginx deployment, AWS servers, networking, and system maintenance.',

      'stack.h2': 'Tech Stack',
      'stack.lead': 'Tools I use daily, grouped by area.',
      'stack.1.dt': 'AI & Voice',
      'stack.2.dt': 'Backend',
      'stack.2.dd': 'Python, Django, FastAPI, RabbitMQ, REST APIs',
      'stack.3.dt': 'Databases',
      'stack.4.dt': 'Infrastructure',
      'stack.5.dt': 'Web & Platforms',

      'exp.h2': 'Experience',
      'exp.lead': 'Technical career spanning independent development, AI call auditing, and production Voice AI systems.',
      'exp.1.time': 'Mar 2025 – Oct 2026',
      'exp.1.h3': 'Software Developer (Voice AI Systems)',
      'exp.1.p': 'Compañía de Marketing y Servicios S.A.S. Solely designed and deployed a production outbound sales Voice AI agent: pipeline with NeMo, Triton, Gemini, Asterisk/FreePBX, and RabbitMQ; scaled from 15 to 30 concurrent calls through a new architecture (up to 100 as a team on higher-VRAM AWS g5 GPU instances with VPN-restricted administration), prompt compressed ~22,000 to ~4,900 characters, and migration audit.',
      'exp.2.time': 'Mar 2023 – Feb 2025',
      'exp.2.h3': 'Digital Lead / AI Developer',
      'exp.2.p': 'CREAMOS MARKETING LTDA. Initially on-site assignment via Contactamos de Colombia S.A.S. (03/2023–03/2024) followed by direct hire (04/2024–02/2025). Solely developed SindyBot (150+ audios/hour) with WhisperX, PyAnnote, Gemini, Django, Docker, and GitHub Actions.',
      'exp.3.time': '2006 – Present',
      'exp.3.h3': 'Independent Software Developer & IT Consultant',
      'exp.3.p': 'Custom web applications, online stores, Moodle platforms, networking, and IT support for clients and personal projects.',

      'edu.h3': 'Education',
      'edu.p': 'B.Sc. in Systems Engineering, UNIMINUTO. In progress, expected graduation 2027.',

      'contact.h2': 'Have a project in mind?',
      'contact.lead': 'Tell me what you need and I’ll follow up with a proposal. Working remotely from Colombia in Spanish and English.',
      'contact.email': 'Email me',
      'social.aria': 'Profiles and repositories',
      'social.workana.tip': 'Workana',
      'social.workana.aria': 'Workana profile',
      'social.linkedin.tip': 'LinkedIn',
      'social.linkedin.aria': 'LinkedIn profile',
      'social.github.tip': 'GitHub',
      'social.github.aria': 'GitHub profile',

      'footer.text': '© 2026 Harold Castro. Barranquilla, Colombia. Available remotely.'
    }
  };

  var currentLang = 'es';

  function isValidLang(lang) {
    return lang === 'es' || lang === 'en';
  }

  function readStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return isValidLang(saved) ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function saveStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* Ignora errores de almacenamiento (modo privado o restricciones del navegador). */
    }
  }

  function detectLang() {
    var stored = readStoredLang();
    if (stored) return stored;

    var browserLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    return browserLang.indexOf('en') === 0 ? 'en' : 'es';
  }

  function updateToggleUI(lang) {
    App.select('.lang-btn[data-lang]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function applyLang(lang, persist) {
    var target = isValidLang(lang) ? lang : 'es';
    var strings = DICT[target];
    currentLang = target;

    document.documentElement.lang = target;
    document.title = strings['meta.title'];

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', strings['meta.description']);
    }

    App.select('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        el.textContent = strings[key];
      }
    });

    App.select('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        el.innerHTML = strings[key];
      }
    });

    App.select('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        el.setAttribute('aria-label', strings[key]);
      }
    });

    App.select('[data-i18n-tip]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-tip');
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        el.setAttribute('data-tip', strings[key]);
      }
    });

    var photoImg = document.querySelector('#foto img');
    if (photoImg) {
      photoImg.setAttribute('alt', strings['photo.alt']);
    }

    updateToggleUI(target);

    if (persist) {
      saveStoredLang(target);
    }
  }

  App.getLanguage = function () {
    return currentLang;
  };

  App.setLanguage = function (lang) {
    applyLang(lang, true);
  };

  App.initI18n = function () {
    App.select('.lang-btn[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang !== currentLang) {
          applyLang(lang, true);
        }
      });
    });

    applyLang(detectLang(), false);
  };
})(window.Portfolio);
