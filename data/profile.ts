export interface TimelineMilestone {
  id: string;
  period: string;
  phase: string;
  title: string;
  description: string;
  topics: string[];
  isPlaceholder: boolean;
}

export const profile = {
  name: "Ganesh Raj",
  wordmark: "ganesh raj",
  badge: "INDEX",
  identity: "AI Systems Engineering",
  subtitle: "AI & ML Student | Aspiring AI Systems Engineer",
  location: "Mumbai, Maharashtra, India",
  statusBanner: {
    pill: "ACTIVE",
    text: "Currently learning computer architecture, OS fundamentals, and building ML applications",
    ctaLabel: "Open topography",
    ctaHref: "/knowledge",
  },
  hero: {
    pillTag: "PORTFOLIO",
    pillText: "AI & ML Student · AI Systems Engineering",
    headlineLine1: "Engineering",
    headlineLine2Prefix: "Intelligent",
    headlineAccent: "Systems.",
    description:
      "I'm an Artificial Intelligence and Machine Learning student interested in understanding how intelligent systems are designed, developed and deployed. My interests span machine learning, computer architecture, systems programming, AI infrastructure and the engineering foundations behind modern AI systems.",
    primaryCta: {
      label: "Explore knowledge",
      href: "/knowledge",
    },
    secondaryCta: {
      label: "View projects",
      href: "/projects",
    },
    artifacts: {
      topLeftBookTitle: "AI Systems & Architecture",
      topLeftNoteCode: "NOTE · 001",
      topRightCardCode: "LEARNING NOTE · 007",
      topRightCardTitle: "Voice AI Inference Pipeline",
      topRightCardBody:
        "Multi-stage local inference: Silero VAD → OpenWakeWord ONNX → faster-whisper STT running on a thread-safe audio queue.",
      topRightCardPrompt:
        "Exploring: how does KV cache management interact with real-time audio inference?",
      checkpointLabel: "Current focus",
      checkpointValue: "AI Systems & Computer Architecture",
      bottomLeftVenue: "Project · Vocalis",
      bottomLeftTitle: "Low-Latency Voice Activation Engine",
      bottomLeftMeta: "Python · ONNX · Thread-safe IPC",
      bottomRightEyebrow: "ENGINEERING FOCUS · 01",
      bottomRightTitle: "Understanding the full AI computing stack",
      bottomRightBody:
        "From models and algorithms to CPUs, GPUs, memory systems, inference engines and infrastructure.",
      bottomRightFooter: "7 DOMAINS · 50+ NODES MAPPED",
    },
  },
  marqueeRows: [
    [
      { label: "Python", category: "CS" },
      { label: "TensorFlow / Keras", category: "AI" },
      { label: "Computer Vision", category: "AI" },
      { label: "Linear Algebra", category: "MATH" },
      { label: "FastAPI", category: "DATA" },
      { label: "ONNX Runtime", category: "INF" },
      { label: "Memory Hierarchy", category: "SYS" },
      { label: "Linux Fundamentals", category: "INFRA" },
      { label: "scikit-learn", category: "AI" },
      { label: "Quantization", category: "INF" },
    ],
    [
      { label: "NumPy / Pandas", category: "AI" },
      { label: "CPU Architecture", category: "SYS" },
      { label: "Probability & Statistics", category: "MATH" },
      { label: "Docker Fundamentals", category: "INFRA" },
      { label: "Data Structures", category: "CS" },
      { label: "OpenCV", category: "AI" },
      { label: "Concurrency", category: "SYS" },
      { label: "Model Evaluation", category: "AI" },
      { label: "Flask / FastAPI", category: "DATA" },
      { label: "Git & GitHub", category: "CS" },
    ],
  ],
  engineeringBox: {
    paragraphs: [
      "This portfolio is organized as a technical knowledge platform rather than a static resume.",
      "It connects my machine learning projects with the computer systems, mathematical foundations, and infrastructure engineering that make intelligent systems work.",
      "Every domain, concept, and project case study links into a navigable knowledge graph so you can trace how individual projects connect to broader engineering foundations.",
      "I'm Ganesh Raj — an AI & ML student exploring the intersection of artificial intelligence, computer systems and infrastructure.",
    ],
    links: [
      { label: "Explore topography", href: "/knowledge" },
      { label: "Browse projects", href: "/projects" },
    ],
    contents: [
      { num: "01", title: "Knowledge Map", subtitle: "7 domains · 50+ nodes", color: "#F6E05E" },
      { num: "02", title: "ML Projects", subtitle: "built & documented", color: "#D9F99D" },
      { num: "03", title: "Case Studies", subtitle: "architecture & tradeoffs", color: "#F8FAFC" },
      { num: "04", title: "Systems Study", subtitle: "arch & OS internals", color: "#60A5FA" },
      { num: "05", title: "ML Math", subtitle: "foundations & intuitions", color: "#F472B6" },
    ],
  },
  about: {
    academicBackground:
      "Pursuing a Bachelor of Science in Artificial Intelligence and Machine Learning at Pillai College (Autonomous), Pillai University, Panvel. My academic foundation covers Python programming, data structures, algorithms, mathematics for machine learning, and AI/ML fundamentals.",
    technicalInterests:
      "Interested in how intelligent systems work at every level — from mathematical model foundations to CPU and GPU architecture, memory hierarchies, AI inference pipelines, and systems-level infrastructure. I learn by building projects and understanding the systems behind the software I use.",
    engineeringPhilosophy:
      "Learn fundamentals deeply, build practical projects to validate understanding, experiment with real systems, and document the journey honestly. Prefer understanding one layer below the abstraction in use.",
    currentFocus:
      "Building ML applications with Python. Studying computer architecture, operating systems, and memory hierarchy. Exploring AI inference concepts including quantization, model optimization, and inference pipelines.",
    journey: [
      {
        id: "j-01",
        period: "Foundation Phase",
        phase: "CS & MATHEMATICS",
        title: "Programming Foundations, Data Structures & Mathematical Basics",
        description:
          "Started with Python programming, moved into data structures, algorithms, and the mathematical foundations that underpin machine learning — linear algebra, probability and statistics.",
        topics: ["Python", "Data Structures", "Linear Algebra", "Probability"],
        isPlaceholder: false,
      },
      {
        id: "j-02",
        period: "ML Applications Phase",
        phase: "AI & ML DEVELOPMENT",
        title: "Machine Learning, Deep Learning & Computer Vision Projects",
        description:
          "Applied machine learning with scikit-learn, TensorFlow and Keras. Built computer vision systems, classification models, and data processing pipelines. Applied learning through projects.",
        topics: ["TensorFlow", "scikit-learn", "OpenCV", "NumPy", "Pandas"],
        isPlaceholder: false,
      },
      {
        id: "j-03",
        period: "Systems & Backend Phase",
        phase: "DATA & BACKEND ENGINEERING",
        title: "Backend APIs, Databases & Full-Stack Development",
        description:
          "Built full-stack applications combining FastAPI/Flask backends, React frontends, SQL databases, and third-party API integrations. Worked with Supabase, SQLite, and PostgreSQL.",
        topics: ["FastAPI", "Flask", "React", "SQLite", "Supabase"],
        isPlaceholder: false,
      },
      {
        id: "j-04",
        period: "Current Phase",
        phase: "AI SYSTEMS ENGINEERING",
        title: "Exploring Computer Architecture, OS, and AI Inference",
        description:
          "Currently studying computer architecture (CPU/GPU), operating systems, memory hierarchies, and AI systems engineering concepts — how models are optimized, served, and deployed at scale.",
        topics: ["Computer Architecture", "OS Fundamentals", "AI Inference", "Model Optimization"],
        isPlaceholder: false,
      },
    ] as TimelineMilestone[],
  },
  contact: {
    email: "ganeshraj.builds@gmail.com",
    github: { label: "github.com/Ganeshraj-AI", url: "https://github.com/Ganeshraj-AI" },
    linkedin: {
      label: "linkedin.com/in/ganesh-raj-58a061373",
      url: "https://www.linkedin.com/in/ganesh-raj-58a061373/",
    },
    resumeNote:
      "Resume available on request. Contact via email or LinkedIn.",
  },
  disclaimer: undefined,
};
