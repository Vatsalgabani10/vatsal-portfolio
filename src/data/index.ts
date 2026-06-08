export const PERSONAL = {
  name: "Vatsal Gabani",
  title: "Software Engineer",
  tagline: "Building scalable backend systems, AI-enabled workflows, and cloud-ready applications.",
  location: "San Jose, CA",
  email: "vrgabani10@gmail.com",
  github: "https://github.com/Vatsalgabani10",
  linkedin: "https://www.linkedin.com/in/vatsal-gabani-5a793a2a0/",
  openTo: [
    "Software Engineer",
    "Backend Engineer",
    "Python Developer",
    "Full Stack Engineer",
    "AI Backend Engineer",
    "Cloud Backend Engineer",
  ],
};

export const METRICS = [
  { value: "3+", label: "Years Engineering Experience" },
  { value: "10K+", label: "Active Users Supported" },
  { value: "99.9%", label: "Uptime Maintained" },
  { value: "2×", label: "API Latency Reduction (300ms → 150ms)" },
  { value: "30%", label: "Deployment Frequency Improved" },
  { value: "15%", label: "Incident Response Time Reduced" },
];

export const SKILLS = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Bash", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Django", "Django REST Framework", "FastAPI", "Flask", "Node.js", "Express.js", "Spring Boot", "REST APIs", "GraphQL", "gRPC", "Microservices"],
  },
  {
    category: "AI & Data Engineering",
    items: ["LLM Integration", "Retrieval-Augmented Generation", "Vector Search", "Semantic Search", "Embeddings", "NLP Workflows", "Prompt Engineering", "Data Pipelines", "Rule-Based AI"],
  },
  {
    category: "Databases & Search",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Oracle DB", "SQL Server"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "AWS EC2", "AWS S3", "AWS Lambda", "Terraform", "GitHub Actions", "Jenkins", "Nginx"],
  },
  {
    category: "Messaging & Streaming",
    items: ["RabbitMQ", "Kafka", "Celery"],
  },
  {
    category: "Monitoring & Observability",
    items: ["Prometheus", "Grafana", "Elasticsearch", "Structured Logging"],
  },
  {
    category: "Testing",
    items: ["PyTest", "Selenium", "Postman", "Swagger/OpenAPI", "JUnit", "Mockito"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Angular", "Redux", "Tailwind CSS", "Bootstrap", "Material UI"],
  },
];

export const EXPERIENCE = [
  {
    company: "Scale AI",
    location: "San Jose, CA",
    role: "Software Engineer",
    period: "Aug 2025 – Present",
    current: true,
    bullets: [
      "Developed and maintained scalable Python, Django, and FastAPI-based backend services supporting 10,000+ active users with 99.9% application uptime.",
      "Optimized backend API performance through Redis caching, database query tuning, and async processing — reducing average response time from 300ms to 150ms.",
      "Designed RESTful APIs and microservices for third-party integrations, improving system scalability and service-to-service communication.",
      "Built AI-assisted backend workflows for data classification, automated decision support, intelligent search, and rule-based recommendations using Python-based processing services.",
      "Integrated structured data-processing pipelines to validate, transform, and enrich application data before exposure through backend APIs.",
      "Built CI/CD pipelines using GitHub Actions and Docker, increasing deployment frequency by 30% and reducing manual release effort.",
      "Collaborated cross-functionally with PMs and UX teams to deliver scalable technical solutions, contributing to a 25% improvement in user engagement metrics.",
    ],
    stack: ["Python", "Django", "FastAPI", "Redis", "Docker", "GitHub Actions", "AWS", "PostgreSQL"],
  },
  {
    company: "Mphasis Lanka",
    location: "India",
    role: "Software Engineer",
    period: "Jan 2022 – Aug 2024",
    current: false,
    bullets: [
      "Developed and deployed a high-availability Flask-based microservice for real-time data processing, reducing operational latency by 25%.",
      "Built REST API endpoints for internal application workflows including request processing, business-rule execution, validation, and structured response generation.",
      "Implemented logging and monitoring workflows using Prometheus and Grafana, improving system visibility and reducing incident response time by 15%.",
      "Supported Python-based automation scripts to simplify repetitive backend operations, data validation tasks, and internal reporting workflows.",
      "Collaborated with UX and engineering teams to improve frontend usability and application workflows, contributing to a 20% increase in user retention.",
    ],
    stack: ["Python", "Flask", "REST APIs", "Prometheus", "Grafana", "PostgreSQL", "Docker"],
  },
];

export const PROJECTS = [
  {
    id: "ticket-intelligence",
    title: "AI-Powered Ticket Intelligence & Resolution Platform",
    subtitle: "AI Backend Engineering · NLP · Semantic Search",
    description:
      "A FastAPI-based AI-enabled backend platform that analyzes support tickets, classifies issue categories, identifies urgency levels, and recommends resolution steps using NLP workflows and rule-based intelligence.",
    problem:
      "Support teams spend hours manually triaging tickets, searching past incidents, and identifying resolution steps — introducing latency and human error into critical workflows.",
    built:
      "Designed a FastAPI service layer handling ticket ingestion, text preprocessing, classification, semantic search via vector embeddings, recommendation generation, and status tracking. Integrated a vector-based retrieval pipeline to match incoming tickets against historical incidents and knowledge-base articles in milliseconds.",
    highlights: [
      "FastAPI service layer with async request handling",
      "NLP preprocessing pipeline for ticket normalization",
      "Semantic search via embeddings and vector retrieval",
      "Rule-based classification and urgency scoring",
      "Historical ticket matching and knowledge-base linking",
      "REST APIs for ingestion, status tracking, and reporting",
    ],
    architecture: [
      { label: "API Layer", detail: "FastAPI with async endpoints for ticket CRUD, ingestion, and retrieval" },
      { label: "NLP Pipeline", detail: "Text preprocessing, tokenization, entity extraction, and normalization" },
      { label: "Vector Search", detail: "Embedding generation and cosine-similarity retrieval against incident history" },
      { label: "Classification Engine", detail: "Rule-based category and urgency scoring with configurable thresholds" },
      { label: "Recommendation Service", detail: "Resolution step generation from KB matching and historical patterns" },
      { label: "Status Tracking", detail: "Lifecycle management from ingestion to resolved state" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Elasticsearch", "Vector Embeddings", "NLP", "Docker"],
    github: null,
    featured: true,
    color: "blue",
  },
  {
    id: "incident-intelligence",
    title: "Cloud-Native Incident Intelligence & Observability Platform",
    subtitle: "Backend Architecture · Distributed Systems · Production Reliability",
    description:
      "A production-grade observability and incident-intelligence platform using Python, FastAPI, PostgreSQL, Redis, Prometheus, Grafana, and Elasticsearch to centralize service health, logs, alerts, and incident signals into a unified engineering dashboard.",
    problem:
      "Engineering teams operating distributed systems struggle with fragmented monitoring: alerts firing across multiple tools, no correlation layer, duplicated noise, and no single view of service health.",
    built:
      "Architected a backend platform that collects, normalizes, and exposes monitoring data from multiple backend services. Implemented alert grouping, incident correlation, duplicate-alert suppression, and service-level health scoring backed by PostgreSQL, Redis, and Elasticsearch.",
    highlights: [
      "Centralized service health API collecting from multiple sources",
      "Alert grouping and duplicate-alert reduction logic",
      "Incident correlation across services and time windows",
      "Service-level health scoring with configurable thresholds",
      "PostgreSQL-backed incident records with Redis hot-path caching",
      "Elasticsearch for full-text log search and historical queries",
      "Prometheus/Grafana integration for metrics visualization",
    ],
    architecture: [
      { label: "Data Ingestion", detail: "Agents collect metrics, logs, and alerts from registered services" },
      { label: "Normalization Layer", detail: "Standardizes signals across different schemas into a unified event model" },
      { label: "Correlation Engine", detail: "Groups related alerts by time window, service, and error fingerprint" },
      { label: "Health Scoring", detail: "Computes real-time SLO-style health scores per service and dependency" },
      { label: "Storage", detail: "PostgreSQL for structured data, Redis for hot-path cache, ES for log search" },
      { label: "Dashboards", detail: "Grafana dashboards powered by Prometheus metrics endpoints" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Elasticsearch", "Prometheus", "Grafana", "Docker", "Kubernetes"],
    github: null,
    featured: true,
    color: "emerald",
  },
  {
    id: "f1lab",
    title: "F1Lab",
    subtitle: "Full-Stack · Data-Driven · Predictive Analytics",
    description:
      "A Formula 1 prediction-first web application delivering race winner probabilities, explainable factor scoring, and actual-vs-predicted race comparisons in a polished dashboard experience.",
    problem:
      "F1 data is rich but scattered — qualifying times, team performance, weather, and historical results exist in silos, making prediction and comparison difficult for enthusiasts and analysts.",
    built:
      "Built a Next.js application with Tailwind CSS that surfaces prediction scores backed by explainable factor scoring. Designed actual-vs-predicted comparison views and a data-visualization-first product experience.",
    highlights: [
      "Next.js application architecture with TypeScript",
      "Tailwind CSS responsive dashboard UI",
      "Race winner probability modeling",
      "Explainable factor scoring per driver/constructor",
      "Actual-vs-predicted comparison views",
      "Data visualization and analytics-style presentation",
    ],
    architecture: [
      { label: "Frontend", detail: "Next.js + TypeScript with Tailwind CSS responsive layout" },
      { label: "Prediction Engine", detail: "Factor scoring model weighing qualifying, team form, and historical data" },
      { label: "Explainability", detail: "Per-factor breakdown showing contribution to final probability score" },
      { label: "Comparison View", detail: "Side-by-side actual vs predicted results with delta indicators" },
      { label: "Data Layer", detail: "Structured race data pipeline feeding the prediction and visualization components" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Data Visualization"],
    github: "https://github.com/Vatsalgabani10/F1Lab",
    featured: true,
    color: "red",
  },
  {
    id: "airwatch",
    title: "AirWatch",
    subtitle: "Real-Time Data · Health Risk Scoring · Dashboard",
    description:
      "A Southern California air quality dashboard that transforms live AQI and pollutant data into personalized health-risk insights, ranking danger levels 1–10 based on real-time air quality conditions.",
    problem:
      "Raw AQI numbers don't communicate personal health risk clearly — residents need interpretable, actionable insights rather than technical pollutant readings.",
    built:
      "Built a TypeScript application that consumes live AQI and pollutant feeds, applies a risk-scoring model, and presents health-tier rankings and actionable guidance in a clean dashboard UI.",
    highlights: [
      "TypeScript application with live AQI data feeds",
      "Custom health-risk scoring model (1–10 scale)",
      "Pollutant-level breakdown per location",
      "Dashboard-style UI with data interpretation",
      "Personalized health guidance based on risk tier",
      "Southern California geolocation awareness",
    ],
    architecture: [],
    stack: ["TypeScript", "React", "AQI APIs", "Data Visualization", "Tailwind CSS"],
    github: "https://github.com/Vatsalgabani10/AirWatch",
    featured: false,
    color: "cyan",
  },
  {
    id: "apex-ledger",
    title: "Apex Ledger (betonRace)",
    subtitle: "Full-Stack · Authentication · Transactional Workflows",
    description:
      "A private Formula 1 P1–P10 prediction application with secure login, email verification, session management, wallet tracking, and database-backed race entry workflows.",
    problem:
      "Private prediction leagues need secure user management, transactional account balances, and reliable multi-step entry flows — not just a form submission.",
    built:
      "Built a full-stack application with Node.js/Express backend featuring complete authentication (signup, login, email verification, password reset), session management, wallet/balance tracking, and a database-backed race entry submission system.",
    highlights: [
      "Node.js / Express backend",
      "Full authentication flow: signup, login, email verification, password reset",
      "Secure session management",
      "Wallet and account balance tracking",
      "Database-backed race entry workflow",
      "P1–P10 prediction submission interface",
    ],
    architecture: [],
    stack: ["Node.js", "Express.js", "PostgreSQL", "Session Management", "Nodemailer", "HTML/CSS/JS"],
    github: "https://github.com/Vatsalgabani10/betonRace",
    featured: false,
    color: "violet",
  },
];

export const EDUCATION = [
  {
    degree: "Master of Science, Computer Science",
    school: "California State University, Fullerton",
    location: "USA",
  },
  {
    degree: "Bachelor of Engineering, Computer Engineering",
    school: "Gujarat Technological University",
    location: "India",
  },
];
