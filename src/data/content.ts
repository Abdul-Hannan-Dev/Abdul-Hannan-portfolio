// Single source of truth. Every fact here comes from Abdul Hannan's CV.
export const profile = {
  name: "Abdul Hannan",
  title: "AI Automation Engineer",
  tagline: "n8n • AI Agents • API Integrations • Workflow Automation",
  location: "Karachi, Sindh, Pakistan",
  email: "hannan.rizwan.tech@gmail.com",
  phone: "+92 317 8532616",
  phoneHref: "tel:+923178532616",
  linkedin: "https://www.linkedin.com/in/abdul-hannan-muhammad-rizwan-37447a315",
  github: "https://github.com/Abdul-Hannan-Dev",
  cv: "/Abdul-Hannan-CV.pdf",
  intro:
    "I design and run n8n workflows, AI chatbots and agents, and API integrations that remove repetitive work for marketing teams and content businesses.",
};

export const about = {
  paragraphs: [
    "I'm an AI Automation Engineer based in Karachi. My day-to-day is turning slow, manual publishing and marketing operations into reliable n8n pipelines that generate, schedule and publish content on their own.",
    "At Xentrics Pro I automated the publication of 150+ AI-assisted articles across 12 WordPress websites, including images, categories, tags and SEO-friendly URLs. At Walzix Media I build and maintain workflows for several marketing clients, automating social media platforms and multi-platform publishing.",
    "Behind the automation sits a Python foundation: FastAPI services and AI-based chatbots. I'm studying BS Computer Software Engineering alongside full-time work.",
  ],
  highlights: [
    "Multi-client marketing automation and troubleshooting API, scheduling and publishing failures",
    "RAG-based AI chatbots and agents, enabled from document ingestion and embedding to context-based retrieval and data storage",
    "REST API and third-party integrations with validation and error handling",
    "Python / FastAPI applications deployed as live apps",
  ],
};

export const expertise = [
  { icon: "workflow", title: "Workflow Automation", text: "Multi-step n8n workflows for content generation, scheduling and cross-platform publishing, built to be reusable per client." },
  { icon: "bot", title: "AI Chatbots & Agents", text: "Tool-restricted chatbots and agents built with LangChain, RAG and LLM APIs." },
  { icon: "plug", title: "API Integrations", text: "Third-party REST API integrations, with validation and error handling." },
  { icon: "send", title: "Social Platforms & Email Outreach", text: "Social media automation and outreach with Publer, Bundle.social and Zernio, plus an automated email delivery system." },
  { icon: "server", title: "Python Backends", text: "JWT-authenticated FastAPI applications with data storage in SQL, MongoDB and PostgreSQL." },
  { icon: "cloud", title: "Containers & Cloud", text: "Containerization of application code in Docker and deployment on AWS." },
];

export const skillGroups = [
  { title: "Automation & Workflows", items: ["n8n", "Publer", "Zernio", "Bundle.social"] },
  { title: "AI & Agents", items: ["OpenAI", "Gemini", "Groq", "LangChain", "LangGraph", "RAG", "Codex"] },
  { title: "Languages, Backend & Integrations", items: ["Python", "FastAPI", "REST APIs"] },
  { title: "Data & Databases", items: ["SQL", "PostgreSQL", "MongoDB", "Qdrant"] },
  { title: "Cloud & Dev Tools", items: ["AWS", "Docker", "Git", "GitHub"] },
];

export const experience = [
  {
    role: "Automation Engineer",
    company: "Walzix Media",
    period: "Oct 2026 – Present",
    summary: "Automated distribution of marketing content across multiple platforms through Zernio.",
    points: [
      "Design and maintain n8n workflows that automate branded social media content and promotional campaigns for multiple clients.",
      "Integrate AI-based image and video analysis with brand-specific caption generation, media uploads and scheduled multi-platform publishing.",
      "Customize workflows to each client's requirements and troubleshoot API, scheduling and publishing failures to keep operations running.",
    ],
  },
  {
    role: "Automation Engineer",
    company: "Xentrics Pro",
    period: "Feb 2026 – Present",
    summary: "Automated daily posting of 150+ news articles and 50+ outreach emails.",
    points: [
      "Built n8n workflows to generate, schedule and publish 150+ AI-assisted articles across 12 WordPress websites, including images, categories, tags and SEO-friendly URLs, and distributed them across multiple platforms through Publer and Zernio.",
      "Built a workflow that sends 50+ marketing outreach emails to different businesses.",
      "Reduced manual publishing effort by more than 90% through API integration, reusable automation logic and content scheduling.",
    ],
  },
  {
    role: "Python Developer",
    company: "UXGENIE",
    period: "Sep 2025 – Oct 2025",
    summary: "Python apps and automated data tooling.",
    points: [
      "Developed and deployed Python applications with FastAPI and SQLite, including backend APIs and interactive interfaces.",
      "Created an automated file-classification system and integrated external REST APIs with validation and error handling.",
    ],
  },
];

export const projects = [
  {
    name: "Crypto AI Chatbot",
    date: "Jan 2026",
    kind: "AI Agent · RAG",
    icon: "bot",
    problem: "General chatbots answer crypto questions with unverified, unscoped claims.",
    description:
      "A RAG-based, tool-restricted cryptocurrency AI agent that answers from approved tools and data, with source verification, confidence scoring and context-aware memory.",
    features: ["Tool-restricted agent", "Source verification", "Confidence scoring", "Context-aware memory"],
    tech: ["Python", "Streamlit", "Groq API", "LangChain", "Pydantic", "REST APIs", "SQL"],
    live: "https://abdul-hannan-dev-crypto-ai-chatbot.streamlit.app/",
    featured: true,
  },
  {
    name: "AI Weather Chatbot",
    date: "Dec 2025",
    kind: "LLM App",
    icon: "cloud",
    problem: "Weather data is easier to use when you can simply ask for it in plain language.",
    description:
      "A conversational interface powered by Groq that answers using live OpenWeatherMap data, with input validation and error handling.",
    features: ["Live OpenWeatherMap data", "Groq-powered chat", "Input validation", "Error handling"],
    tech: ["Python", "Streamlit", "Groq API", "OpenWeatherMap API"],
    live: "https://abdul-hannan-dev-weather-chatbot.streamlit.app/",
  },
  {
    name: "Automated Data Quality Platform",
    date: "Sep 2025 · UXGENIE",
    kind: "Data Platform",
    icon: "chart",
    problem: "Checking CSV files by hand for quality issues is slow and inconsistent.",
    description:
      "A platform with reusable CSV validation rules and interactive pass/fail dashboards.",
    features: ["Reusable validation rules", "Pass/fail dashboards", "CSV processing"],
    tech: ["Python", "Streamlit", "SQLite", "Pandas", "Plotly"],
    live: "https://abdul-hannan-dev-automate-main-mkfq8c.streamlit.app/",
  },
];

export const education = [
  { title: "BS Computer Software Engineering", place: "Virtual University, Karachi", period: "Expected 2030", note: "In progress, pursued alongside full-time work." },
  { title: "Intermediate, Computer Science", place: "Adamjee Govt Sci College", period: "2026", note: "" },
];

export const training = [
  { title: "Agentic AI", place: "Saylani Mass IT Program", year: "2025", text: "RAG-based chatbots, n8n automation, LLM integrations, Computer Vision." },
  { title: "Cloud Data Engineering", place: "Saylani Mass IT Hub", year: "2025", text: "AWS, Docker, SQL, MongoDB, PostgreSQL, Snowflake, ETL." },
  { title: "Python Programming", place: "Saylani Mass IT Hub", year: "2024", text: "Python, FastAPI, GitHub." },
];
