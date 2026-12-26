// Todos los datos salen de los CV del usuario. No agregar nada que no figure ahí:
// si falta un dato, usar "[Completar: ...]". Solo se ofrece para descargar el CV Backend
// y el teléfono no se publica.
// La foto y el CV están en la carpeta public/.

export const profile = {
    fullName: "Sebastián Jorge Rodrigo Godoy",
    shortName: "Sebastián Rodrigo",
    role: "Desarrollador Backend Trainee/Jr. & Datos",
    tagline: "Del diagrama al contenedor: diseño, programo y despliego.",
    photoUrl: `${import.meta.env.BASE_URL}sebastian-rodrigo.jpg`,
    email: "seba.iron28@gmail.com",
    linkedin: "https://www.linkedin.com/in/sebastian-rodrigo-godoy",
    github: "https://github.com/sebastianJRG",
    cvUrl: `${import.meta.env.BASE_URL}cv-sebastian-rodrigo.pdf`,
    cvFileName: "CV - Sebastian Rodrigo.pdf",
} as const;

export const summary = {
    text: "Me interesa entender un sistema completo y no solo la parte que me toca: cómo se diseña, cómo se despliega y qué necesita para seguir funcionando en producción. Disfruto formar parte del equipo que lo mantiene en marcha y seguir cada etapa del proceso. Por eso empiezo por backend y datos, con la mirada puesta a largo plazo en infraestructura (DevOps/SRE).",
    facts: [
        {
            title: "Curso de Infraestructura",
            lines: [
                "JDev Soluciones Digitales, 08/2026 a 09/2026",
                "Despliegue de aplicaciones on-premise y en la nube con Docker, Nginx, pipelines CI/CD (GitHub Actions) y configuración de máquinas virtuales.",
            ],
        },
        {
            title: "Trabajo actual",
            lines: ["Operario de Producción — JH Bourlot, desde 12/2024"],
        },
        {
            title: "Ubicación",
            lines: ["Parque Patricios, CABA, Argentina (UTC-3)"],
        },
        {
            title: "Idiomas",
            lines: ["Español (nativo), inglés A2"],
        },
    ],
} as const;

export const stack = [
    {
        category: "Backend y programación",
        items: ["Java", "Spring Boot", "Node.js", "Express", "JavaScript", "C (concurrencia, sockets TCP)"],
    },
    {
        category: "Datos y bases de datos",
        items: [
            "SQL Server (T-SQL)",
            "Stored procedures, triggers, funciones y transacciones",
            "MySQL",
            "PostgreSQL",
            "Modelado relacional y normalización (1FN–3FN)",
            "Nociones de modelado multidimensional: estrella, copo de nieve, constelación",
            "MongoDB (nociones vía Mongoose)",
        ],
    },
    {
        category: "Arquitectura, APIs y testing",
        items: [
            "Arquitectura orientada a servicios",
            "APIs REST",
            "RabbitMQ",
            "Autenticación JWT",
            "Swagger",
            "Axios",
            "Jest",
            "TDD",
            "Testing por capas",
        ],
    },
    {
        category: "Infraestructura y observabilidad",
        items: [
            "Docker",
            "Docker Compose",
            "Nginx",
            "GitHub Actions (CI/CD)",
            "Microsoft Azure (VMs)",
            "Linux / Bash scripting",
            "Grafana",
            "Loki",
            "Git/GitHub",
        ],
    },
    {
        category: "Complementario",
        items: ["React JS", "React Native/Expo"],
    },
] as const;

export type Project = {
    id: string;
    title: string;
    /** Período tal como figura en el CV; se muestra con formatPeriod. */
    period: string;
    summary: string;
    tags: readonly string[];
    repoUrl: string;
    demoUrl?: string;
    context: string;
    role: string;
    decisions: readonly string[];
    /** Texto escrito por el usuario. */
    learnings: string;
};

export const projects: readonly Project[] = [
    {
        id: "donatrack",
        title: "DonaTrack",
        period: "04/2026 – 11/2026",
        summary: "Gestión y trazabilidad de donaciones con arquitectura distribuida y persistencia políglota.",
        tags: ["Java", "Spring Boot", "MySQL", "MongoDB", "RabbitMQ", "Grafana/Loki", "Docker"],
        repoUrl: "https://github.com/sebastianJRG/2026-tpa-mi-no-grupo-10-2-Donatrack",
        context:
            "Trabajo práctico anual grupal de Diseño de Sistemas de Información (UTN FRBA): un sistema de gestión y trazabilidad de donaciones.",
        role: "Desarrollo backend, modelado de dominio y datos, y diseño de la comunicación entre servicios.",
        decisions: [
            "Arquitectura distribuida orientada a servicios en Java / Spring Boot, con cliente liviano desacoplado.",
            "Persistencia políglota: MySQL, y MongoDB en logística.",
            "Mensajería asíncrona con RabbitMQ.",
            "Observabilidad con Grafana/Loki y despliegue en Docker.",
        ],
        learnings:
            "Aprendí a diseñar un sistema distribuido por etapas: modelar el dominio, repartir responsabilidades entre servicios y definir cómo se comunican para seguir cada donación desde el depósito hasta la entrega.",
    },
    {
        id: "codigo-a-voluntad",
        title: "Código a Voluntad",
        period: "2C 2026",
        summary: "Plataforma colaborativa de software con login stateless con JWT y despliegue en Azure.",
        tags: ["Node.js", "Express", "React JS", "MongoDB", "Swagger", "Jest", "Nginx", "CI/CD"],
        repoUrl: "https://github.com/sebastianJRG/2026-2c-lu-sa-grupo-4-copia-personal",
        context:
            "Trabajo práctico grupal de Desarrollo de Software (UTN FRBA): una plataforma colaborativa de software, hecha como aplicación web.",
        role: "Diseño e implementación de objetos de dominio en backend, login stateless con JWT, autenticación, autorización y protección de rutas.",
        decisions: [
            "Backend en Node.js / Express y frontend en React JS (Axios).",
            "Persistencia en MongoDB (Mongoose).",
            "Documentación con Swagger y testing por capas con Jest.",
            "Docker, Nginx, CI/CD en GitHub Actions y despliegue en Azure (VMs).",
        ],
        learnings:
            "Aprendí a construir una aplicación web por iteraciones, desde la API hasta la interfaz y el despliegue. En mi parte, a modelar el dominio y proteger las rutas según quién accede.",
    },
    {
        id: "ai-ticket-it",
        title: "AI Ticket IT",
        period: "2C 2026",
        summary: "Venta de entradas que evita la sobreventa, desarrollada con TDD y spec-driven development.",
        tags: ["Node.js", "Express", "React Native", "Expo", "TDD"],
        repoUrl: "https://github.com/sebastianJRG/ai_ticket_it",
        demoUrl: "https://www.youtube.com/watch?v=O2PoDm5yphw",
        context:
            "Trabajo práctico individual de Desarrollo de Software (UTN FRBA): una aplicación de venta de entradas, con backend y app móvil.",
        role: "Trabajo individual. Desarrollado bajo TDD y flujo spec-driven development con agentes de código (Claude Code y Cline), con revisión y corrección manual de arquitectura, sesiones y respuestas HTTP.",
        decisions: [
            "Backend en Node.js / Express con arquitectura en capas e inyección de dependencias.",
            "Máquina de estados y exclusión mutua ante sobreventa, respondiendo con HTTP 409.",
            "Validación por esquemas y manejo centralizado de errores.",
            "App en React Native (Expo).",
        ],
        learnings:
            "Aprendí a usar la IA como herramienta principal de desarrollo sin dejar de lado el criterio técnico: probar lo que genera y corregir a mano lo que resuelve mal.",
    },
    {
        id: "malloc-os",
        title: "Malloc-OS",
        period: "03/2026 – 07/2026",
        summary: "Simulador de sistema operativo distribuido en C; lideré el módulo de memoria.",
        tags: ["C", "Sockets TCP", "Mutex", "Valgrind"],
        repoUrl: "https://github.com/sebastianJRG/tp-2026-1c-Malloc-OS",
        context:
            "Trabajo práctico grupal (5 integrantes) de Sistemas Operativos (UTN FRBA): un simulador de sistema operativo distribuido, aprobado en primera instancia.",
        role: "Liderazgo del módulo de administración de memoria y resolución de bugs de concurrencia en el planificador.",
        decisions: [
            "Simulador en C con 6 módulos comunicados por sockets TCP.",
            "Administración de memoria con segmentación pura, Best/Worst Fit y compactación en caliente.",
            "Concurrencia del planificador resuelta con mutex; sin fugas, validado con Valgrind.",
        ],
        learnings:
            "Aprendí a llevar la teoría de sistemas operativos al código: administrar memoria con segmentación, sincronizar hilos y depurar problemas de concurrencia en un sistema de varios módulos.",
    },
];

export const sections = [
    { id: "inicio", label: "Inicio" },
    { id: "resumen", label: "Resumen" },
    { id: "stack", label: "Stack" },
    { id: "proyectos", label: "Proyectos" },
    { id: "contacto", label: "Contacto" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
