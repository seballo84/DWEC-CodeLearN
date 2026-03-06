import { Course } from '../interfaces/course-interface'; // Importamos la interfaz del curso

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'Master en Java 21 y Spring Boot',
    description: 'De cero a experto en el ecosistema backend más demandado por las empresas.',
    price: 49.99,
    rating: 4.8,
    image: 'https://picsum.photos/seed/java/400/250',
    category: 'Java',
    level: 'Intermedio',
    videoPreviewId: 'A74n6f6qW80', // Java en 10 minutos
  },
  {
    id: 2,
    title: 'Python para Inteligencia Artificial',
    description: 'Aprende NumPy, Pandas y Scikit-Learn para crear tus propios modelos de IA.',
    price: 39.99,
    rating: 4.9,
    image: 'https://picsum.photos/seed/python/400/250',
    category: 'Python',
    level: 'Iniciación',
    videoPreviewId: 'rfscVS0vtbw', // Python para IA
  },
  {
    id: 3,
    title: 'Angular Pro: Arquitectura Avanzada',
    description: 'Domina Signals, Control Flow y optimización de rendimiento en aplicaciones SPA.',
    price: 54.99,
    rating: 4.7,
    image: 'https://picsum.photos/seed/angular/400/250',
    category: 'Angular',
    level: 'Avanzado',
    videoPreviewId: 'fXpMHIum4vU', // Introducción a Angular
  },
  {
    id: 4,
    title: 'PHP 8.3 y Laravel 11 Mastery',
    description: 'Construye aplicaciones web robustas siguiendo patrones de diseño modernos.',
    price: 44.99,
    rating: 4.6,
    image: 'https://picsum.photos/seed/laravel/400/250',
    category: 'PHP',
    level: 'Intermedio',
    videoPreviewId: '2n6P8Tz9Y6Y', // Laravel 11 intro
  },
  {
    id: 5,
    title: 'C# y .NET Core para Videojuegos',
    description:
      'Introducción al desarrollo de videojuegos y aplicaciones empresariales con Microsoft.',
    price: 59.99,
    rating: 4.5,
    image: 'https://picsum.photos/seed/csharp/400/250',
    category: 'C#',
    level: 'Iniciación',
    videoPreviewId: 'gfkTfcpWqAY', // C# para juegos
  },
  {
    id: 6,
    title: 'JavaScript Moderno (ES6+)',
    description: 'Todo lo que necesitas saber antes de saltar a cualquier framework de JS.',
    price: 29.99,
    rating: 4.9,
    image: 'https://picsum.photos/seed/js/400/250',
    category: 'JavaScript',
    level: 'Iniciación',
    videoPreviewId: 'ivdTnPlvcS0', // JS Moderno
  },
  {
    id: 7,
    title: 'React.js + Next.js 14',
    description: 'Crea sitios web ultrarrápidos con renderizado en el lado del servidor.',
    price: 49.99,
    rating: 4.7,
    image: 'https://picsum.photos/seed/react/400/250',
    category: 'React',
    level: 'Intermedio',
    videoPreviewId: 'SqcY0GlETPk', // Next.js 14 intro
  },
  {
    id: 8,
    title: 'Docker y Kubernetes: DevOps',
    description: 'Aprende a desplegar y escalar aplicaciones en contenedores como un pro.',
    price: 65.0,
    rating: 4.8,
    image: 'https://picsum.photos/seed/devops/400/250',
    category: 'DevOps',
    level: 'Avanzado',
    videoPreviewId: '3c-iBn73dDE', // Docker & Kubernetes
  },
  {
    id: 9,
    title: 'Flutter: Apps para iOS y Android',
    description: 'Un solo código para todas las plataformas móviles con el framework de Google.',
    price: 44.99,
    rating: 4.6,
    image: 'https://picsum.photos/seed/flutter/400/250',
    category: 'Mobile',
    level: 'Intermedio',
    videoPreviewId: 'VPvVD8t02U8', // Flutter en 100 segundos
  },
  {
    id: 10,
    title: 'Node.js y Express Avanzado',
    description: 'Crea APIs RESTful escalables y maneja bases de datos NoSQL con MongoDB.',
    price: 39.99,
    rating: 4.5,
    image: 'https://picsum.photos/seed/node/400/250',
    category: 'NodeJS',
    level: 'Intermedio',
    videoPreviewId: 'TlB_eWDSMt4', // Node.js intro
  },
  {
    id: 11,
    title: 'SQL y PostgreSQL desde cero',
    description: 'Domina el lenguaje de consultas y el diseño de bases de datos relacionales.',
    price: 24.99,
    rating: 4.7,
    image: 'https://picsum.photos/seed/sql/400/250',
    category: 'Bases de Datos',
    level: 'Iniciación',
    videoPreviewId: 'HXV3zeQKqGY', // SQL intro
  },
  {
    id: 12,
    title: 'Swift: Desarrollo para Apple',
    description: 'Crea aplicaciones nativas para iPhone, iPad y Mac con el lenguaje de Apple.',
    price: 59.99,
    rating: 4.8,
    image: 'https://picsum.photos/seed/swift/400/250',
    category: 'Mobile',
    level: 'Intermedio',
    videoPreviewId: 'UlpfG734PP0', // Swift intro
  },
  {
    id: 13,
    title: 'Vue.js 3 y Pinia',
    description: 'El framework de JavaScript más progresivo y fácil de aprender para interfaces.',
    price: 34.99,
    rating: 4.6,
    image: 'https://picsum.photos/seed/vue/400/250',
    category: 'Vue',
    level: 'Iniciación',
    videoPreviewId: 'FXpIoQ_rT_c', // Vue 3 intro
  },
  {
    id: 14,
    title: 'Cyberseguridad para Devs',
    description: 'Protege tus aplicaciones contra ataques SQLi, XSS y mucho más.',
    price: 69.99,
    rating: 4.9,
    image: 'https://picsum.photos/seed/security/400/250',
    category: 'Seguridad',
    level: 'Avanzado',
    videoPreviewId: 'z5nc9MDq5dE', // Cyberseguridad intro
  },
  {
    id: 15,
    title: 'Git y GitHub: Workflow',
    description: 'Gestión de versiones y trabajo en equipo para desarrolladores modernos.',
    price: 19.99,
    rating: 5.0,
    image: 'https://picsum.photos/seed/git/400/250',
    category: 'Herramientas',
    level: 'Iniciación',
    videoPreviewId: 'RGOj5yH7evk', // Git & GitHub
  },
  {
    id: 16,
    title: 'Rust para Sistemas',
    description: 'Aprende el lenguaje más amado por su seguridad en memoria y rendimiento.',
    price: 55.0,
    rating: 4.7,
    image: 'https://picsum.photos/seed/rust/400/250',
    category: 'Rust',
    level: 'Avanzado',
    videoPreviewId: '5C_HPTJg5ek', // Rust en 100 segundos
  },
  {
    id: 17,
    title: 'TypeScript Total',
    description: 'Añade tipos a tu JavaScript para evitar errores en producción.',
    price: 29.99,
    rating: 4.8,
    image: 'https://picsum.photos/seed/ts/400/250',
    category: 'TypeScript',
    level: 'Intermedio',
    videoPreviewId: 'zQnBQ4tB3ZA', // TypeScript intro
  },
  {
    id: 18,
    title: 'Testing con Jest y Cypress',
    description: 'Aprende a testear tus aplicaciones para que nunca más se rompan.',
    price: 45.0,
    rating: 4.6,
    image: 'https://picsum.photos/seed/test/400/250',
    category: 'Testing',
    level: 'Intermedio',
    videoPreviewId: '7fX9XvM_8hA', // Testing intro
  },
  {
    id: 19,
    title: 'Kotlin para Android',
    description: 'El lenguaje oficial para el desarrollo móvil en el sistema de Google.',
    price: 49.99,
    rating: 4.7,
    image: 'https://picsum.photos/seed/kotlin/400/250',
    category: 'Mobile',
    level: 'Intermedio',
    videoPreviewId: 'F9UC9DY-vIU', // Kotlin intro
  },
  {
    id: 20,
    title: 'Diseño UI/UX para Programadores',
    description: 'Aprende a diseñar interfaces que tus usuarios amen usar.',
    price: 39.99,
    rating: 4.8,
    image: 'https://picsum.photos/seed/design/400/250',
    category: 'Diseño',
    level: 'Iniciación',
    videoPreviewId: 'c9Wg6ndoxp8', // UI/UX intro
  },
];
