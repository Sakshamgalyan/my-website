import {
  Code2,
  Server,
  Cloud,
  Brain,
  Database,
  Cpu,
  Github,
  ExternalLink,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const personalInfo = {
  name: "Saksham Galyan",
  role: "SDE-1 Full-Stack & Backend Engineer",
  email: "saksham4503@gmail.com",
  phone: "+91-8053800541",
  phoneDisplay: "8053800541",
  location: "Gurgaon / NCR, India",
  siteUrl: "https://saksham.galyan.in",
  github: "https://github.com/sakshamgalyan",
  linkedin: "https://www.linkedin.com/in/sakshamgalyan",
  availability: "Available for full-time, remote or on-site Backend & Full-Stack roles",
  bio: "Full-stack engineer with strong production expertise across backend microservices (Node.js, NestJS, Spring Boot, PostgreSQL) and modern frontend architectures (React, Next.js, TypeScript, Three.js). Experienced in designing resilient payment backends, real-time streaming architectures, AI/ML computer vision defect detection systems, and cross-platform mobile apps.",
  education: {
    institution: "J.C. Bose University of Science and Technology, YMCA",
    degree: "B.Sc. in Robotics and Artificial Intelligence",
    period: "2021 – 2025",
    location: "Faridabad, Haryana",
    coursework: "Data Structures & Algorithms (C++), Artificial Intelligence, Machine Learning, Deep Learning, Soft Computing, Kinematics of Robotics, DBMS, Operating Systems",
  },
};

export const skillsData = [
  {
    category: "Frontend",
    icon: Code2,
    items: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "Context API", "styled-components", "Tailwind CSS", "Docusaurus"],
    description: "Component-driven UI architecture, server components, design systems, and responsive web performance.",
  },
  {
    category: "Graphics & 3D",
    icon: Cpu,
    items: ["Three.js", "WebGL", "React Three Fiber", "@react-three/drei", "Interactive 3D Shaders", "GLTF/GLB Optimization"],
    description: "Immersive canvas rendering, custom lighting, 3D particles, and performant web graphics.",
  },
  {
    category: "Backend & APIs",
    icon: Server,
    items: ["Node.js", "NestJS", "Express.js", "Java Spring Boot", "REST APIs", "WebSockets (Socket.io)", "JWT Auth", "OAuth 2.0", "FFmpeg Pipelines"],
    description: "Scalable microservices, distributed systems, role-based access control (RBAC), and video/audio streaming.",
  },
  {
    category: "Mobile Development",
    icon: Cloud,
    items: ["Flutter", "Dart", "Android SDK", "iOS Deployment", "Firebase Cloud Messaging", "Firebase Auth", "Provider / Riverpod"],
    description: "Cross-platform mobile apps with native fluid UI, background tasks, and seamless REST API sync.",
  },
  {
    category: "Databases & Storage",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Schema Design", "Indexing", "Query Optimization", "Prisma / TypeORM"],
    description: "Relational and document data modeling, transaction integrity, indexing strategies, and caching.",
  },
  {
    category: "DevOps & Cloud",
    icon: Cloud,
    items: ["AWS (EC2, S3, RDS)", "Docker", "CI/CD Pipelines", "GitHub Actions", "Nginx", "Linux Administration", "Vercel"],
    description: "Containerization, automated build/test pipelines, reverse proxies, and cloud infrastructure deployment.",
  },
  {
    category: "AI / ML & Vision",
    icon: Brain,
    items: ["PyTorch", "OpenCV", "TensorFlow", "Scikit-learn", "Computer Vision Defect Detection", "LLM APIs & Prompt Engineering"],
    description: "Edge inference optimization, object detection, real-time video processing, and generative AI integration.",
  },
  {
    category: "Architecture & Fundamentals",
    icon: Layers,
    items: ["System Design (LLD/HLD)", "DSA (C++)", "Multithreading", "Distributed Systems", "Object-Oriented Design", "Design Patterns"],
    description: "Rigorous algorithmic problem solving, clean code principles, event-driven patterns, and low-latency system design.",
  },
];

export const experienceData = [
  {
    company: "Paysecure",
    role: "SDE-1 (Full-Stack Engineer (Frontend-Leaning))",
    period: "Apr 2025 – Present",
    location: "Jaipur, Rajasthan",
    summary: "Spearheaded core frontend modernization, internal UI component libraries, and mission-critical IBAN payment processing pipelines.",
    bullets: [
      "Built and published an internal React component library as a private NPM package with Storybook + Chromatic, standardising reusable UI components and improving design consistency across all corporate products.",
      "Migrated 5+ business modules from Thymeleaf-based server-rendered pages to React, modernising the dashboard by adopting TypeScript, reusable component architecture, and ESLint-enforced code quality.",
      "Architected and launched a developer documentation portal using Docusaurus, React, OpenAPI, and interactive API references, implementing SEO best practices to improve discoverability and reduce developer onboarding effort by 30%.",
      "Designed and delivered an end-to-end IBAN payment workflow, implementing secure REST APIs, transaction orchestration, validation, and real-time payment processing.",
    ],
    tech: ["React", "TypeScript", "Storybook", "Docusaurus", "Node.js", "NestJS", "PostgreSQL", "OpenAPI", "Chromatic"],
  },
  {
    company: "Metalixia (dashboard.metalixia.com)",
    role: "Freelance Full-Stack Developer",
    period: "Jun 2024 – Present",
    location: "Remote",
    summary: "Sole engineer architecting complete enterprise management suite, mobile app, and cloud infrastructure from scratch with zero downtime.",
    bullets: [
      "Sole developer: architected and shipped internal employee management dashboard — owning backend, frontend, infra, and deployment with zero downtime since launch.",
      "Built NestJS REST API backend with RBAC for 6+ user roles, JWT auth, and PostgreSQL schema design with optimized queries for analytics reporting.",
      "Developed cross-platform Flutter mobile app consuming the same backend APIs — delivering a native-feel experience on both iOS and Android for on-the-go employee management.",
      "Configured automated CI/CD deployments and production Linux server monitoring with 99.99% reliability.",
    ],
    tech: ["NestJS", "PostgreSQL", "Flutter", "Dart", "TypeScript", "Docker", "JWT", "REST APIs"],
  },
  {
    company: "ESCORTS KUBOTA LTD",
    role: "AI/ML Engineering Intern",
    period: "Jan 2025 – Apr 2025",
    location: "Faridabad, Haryana",
    summary: "Engineered edge-deployed deep learning computer vision model for manufacturing assembly line quality inspection.",
    bullets: [
      "Built real-time deep learning model for circlip defect detection on assembly lines — achieving 91.1% mAP, replacing manual QC and contributing to ₹3L+(INR) in manufacturing cost savings.",
      "Developed PyQt5 desktop GUI integrated with Mitsubishi PLC via MC Protocol; built MySQL-based analytics logging for production managers.",
      "Optimised inference pipeline for edge deployment on industrial PCs, reducing detection latency to match high-speed assembly line cycles.",
    ],
    tech: ["PyTorch", "OpenCV", "PyQt5", "Mitsubishi PLC", "MC Protocol", "MySQL", "Python"],
  },
];

export const projectsData = [
  {
    id: "paysecure",
    title: "Paysecure — IBAN Payment Engine & Portal",
    categories: ["Backend", "Full-Stack", "AI/ML"],
    image: "/project-paysecure.png",
    stack: "Node.js · NestJS · PostgreSQL · React · TypeScript · ML · AWS",
    tech: ["Node.js", "NestJS", "PostgreSQL", "TypeScript", "React", "Storybook", "ML Fraud Pipeline", "AWS"],
    description:
      "Production-grade IBAN-based payment backend with secure REST APIs, input validation, rate limiting, and an integrated machine learning fraud detection pipeline saving ~$12K/month in chargebacks.",
    highlights: [
      "94.3% precision on ML fraud detection model, preventing 38% of fraudulent attempts.",
      "~$12,000/month saved in chargebacks and illicit dispute costs.",
      "Docusaurus + OpenAPI developer portal reduced partner integration time by 30%.",
      "Migrated legacy dashboards to TypeScript/React with Storybook UI components.",
    ],
    links: [
      { label: "Live Portal", href: "https://paysecure.example.com", icon: ExternalLink },
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
  {
    id: "metalixia",
    title: "Metalixia — Enterprise Dashboard & Mobile App",
    categories: ["Full-Stack", "Mobile", "Backend"],
    image: "/project-metalixia.png",
    stack: "NestJS · PostgreSQL · Flutter · Dart · JWT · Docker",
    tech: ["NestJS", "PostgreSQL", "Flutter", "Dart", "JWT Auth", "RBAC 6+ Roles", "Docker", "Linux"],
    description:
      "Sole developer for an end-to-end employee management platform — backend APIs, web dashboard, iOS/Android mobile apps, and automated deployment infra with zero downtime since launch.",
    highlights: [
      "Built NestJS REST API with RBAC authorization for 6+ distinct organizational roles.",
      "Designed normalized PostgreSQL database schema optimized for real-time reporting.",
      "Shipped cross-platform Flutter application for iOS & Android with offline sync.",
      "Full ownership of DevOps, server provisioning, reverse proxies, and continuous delivery.",
    ],
    links: [
      { label: "Live App", href: "https://dashboard.metalixia.com", icon: ExternalLink },
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
  {
    id: "kubota",
    title: "Escorts Kubota — Circlip Defect Detector",
    categories: ["AI/ML", "Backend"],
    image: "/project-kubota.png",
    stack: "PyTorch · OpenCV · PyQt5 · Mitsubishi PLC · MySQL",
    tech: ["PyTorch", "OpenCV", "PyQt5", "MC Protocol", "MySQL", "Edge Inference", "Python"],
    description:
      "Real-time deep learning computer vision model deployed on manufacturing assembly lines at Escorts Kubota, achieving 91.1% mAP and replacing manual QC inspection.",
    highlights: [
      "Achieved 91.1% mean Average Precision (mAP) on live assembly line camera feeds.",
      "Contributed to ₹3,00,000+ (INR) in saved defect escape costs and labor hours.",
      "Interfaced desktop GUI with industrial Mitsubishi PLC controllers via MC Protocol.",
      "Edge-deployed inference pipeline with sub-100ms latency per tractor component.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
  {
    id: "school",
    title: "School Admin & Real-Time HLS Platform",
    categories: ["Full-Stack", "Real-time", "Backend"],
    image: "/project-school.png",
    stack: "React · Node.js · Express · MongoDB · Next.js · JWT · FFmpeg · Socket.io",
    tech: ["React", "Node.js", "Express", "MongoDB", "Next.js", "JWT", "FFmpeg", "Socket.io", "HLS"],
    description:
      "Multi-tenant educational ERP system featuring 4-tier RBAC, 20+ REST APIs, and an in-house FFmpeg HLS real-time video streaming pipeline with Socket.io push alerts.",
    highlights: [
      "Engineered 4-tier RBAC system (Admin, Teacher, Student, Parent) securing 20+ endpoints.",
      "Built custom video streaming and transcoding pipeline using FFmpeg without third-party fees.",
      "Real-time class broadcasting and WebSocket event notifications via Socket.io.",
      "Complete attendance, gradebook, fee management, and parent portal modules.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
];
