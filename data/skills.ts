export type SkillStatus = "Learning" | "Practicing" | "Applied" | "Exploring";

export interface Skill {
  id: string;
  name: string;
  status: SkillStatus;
  domain: string;
  relatedProjectSlugs: string[];
  note?: string;
}

export const skills: Skill[] = [
  // Programming & CS
  { id: "python", name: "Python", status: "Applied", domain: "programming", relatedProjectSlugs: ["vocalis", "schematch"] },
  { id: "c-lang", name: "C", status: "Learning", domain: "programming", relatedProjectSlugs: [] },
  { id: "cpp", name: "C++", status: "Learning", domain: "programming", relatedProjectSlugs: [] },
  { id: "data-structures", name: "Data Structures", status: "Practicing", domain: "programming", relatedProjectSlugs: [] },
  { id: "algorithms", name: "Algorithms", status: "Practicing", domain: "programming", relatedProjectSlugs: [] },
  { id: "oop", name: "Object-Oriented Programming", status: "Applied", domain: "programming", relatedProjectSlugs: ["vocalis", "schematch"] },
  { id: "git", name: "Git & GitHub", status: "Applied", domain: "programming", relatedProjectSlugs: ["vocalis", "schematch"] },
  { id: "problem-solving", name: "Problem Solving", status: "Practicing", domain: "programming", relatedProjectSlugs: [] },

  // Mathematics
  { id: "linear-algebra", name: "Linear Algebra", status: "Practicing", domain: "mathematics", relatedProjectSlugs: [] },
  { id: "calculus", name: "Calculus", status: "Practicing", domain: "mathematics", relatedProjectSlugs: [] },
  { id: "probability", name: "Probability", status: "Practicing", domain: "mathematics", relatedProjectSlugs: [] },
  { id: "statistics", name: "Statistics", status: "Practicing", domain: "mathematics", relatedProjectSlugs: ["schematch"] },
  { id: "optimization", name: "Optimization", status: "Learning", domain: "mathematics", relatedProjectSlugs: [] },
  { id: "numerical-methods", name: "Numerical Methods", status: "Learning", domain: "mathematics", relatedProjectSlugs: [] },
  { id: "matrix-ops", name: "Matrix Operations", status: "Practicing", domain: "mathematics", relatedProjectSlugs: [] },

  // AI & ML
  { id: "machine-learning", name: "Machine Learning", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["vocalis", "schematch"] },
  { id: "supervised-learning", name: "Supervised Learning", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["schematch"] },
  { id: "deep-learning", name: "Deep Learning", status: "Practicing", domain: "ai-ml", relatedProjectSlugs: [] },
  { id: "neural-networks", name: "Neural Networks", status: "Practicing", domain: "ai-ml", relatedProjectSlugs: [] },
  { id: "computer-vision", name: "Computer Vision", status: "Applied", domain: "ai-ml", relatedProjectSlugs: [], note: "Applied in separate agricultural CV repositories (Farmscan, FasalDrishti)." },
  { id: "tensorflow", name: "TensorFlow / Keras", status: "Applied", domain: "ai-ml", relatedProjectSlugs: [], note: "Used for digit recognition (MNIST) and CNN image classification." },
  { id: "numpy", name: "NumPy", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["vocalis", "schematch"] },
  { id: "pandas", name: "Pandas", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["schematch"] },
  { id: "scikit-learn", name: "scikit-learn", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["schematch"] },
  { id: "opencv", name: "OpenCV", status: "Applied", domain: "ai-ml", relatedProjectSlugs: [], note: "Applied in separate computer vision repositories." },
  { id: "matplotlib", name: "Matplotlib", status: "Applied", domain: "ai-ml", relatedProjectSlugs: [] },
  { id: "model-training", name: "Model Training", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["schematch"] },
  { id: "model-evaluation", name: "Model Evaluation", status: "Applied", domain: "ai-ml", relatedProjectSlugs: ["schematch"] },

  // Computer Systems
  { id: "computer-organization", name: "Computer Organization", status: "Learning", domain: "systems", relatedProjectSlugs: [] },
  { id: "cpu-architecture", name: "CPU Architecture", status: "Exploring", domain: "systems", relatedProjectSlugs: [] },
  { id: "gpu-architecture", name: "GPU Architecture", status: "Exploring", domain: "systems", relatedProjectSlugs: [] },
  { id: "memory-hierarchy", name: "Memory Hierarchy", status: "Exploring", domain: "systems", relatedProjectSlugs: [] },
  { id: "cache-memory", name: "Cache Memory", status: "Exploring", domain: "systems", relatedProjectSlugs: [] },
  { id: "operating-systems", name: "Operating Systems", status: "Learning", domain: "systems", relatedProjectSlugs: [] },
  { id: "linux", name: "Linux Fundamentals", status: "Learning", domain: "systems", relatedProjectSlugs: [] },
  { id: "processes-threads", name: "Processes & Threads", status: "Learning", domain: "systems", relatedProjectSlugs: ["vocalis"] },
  { id: "concurrency", name: "Concurrency", status: "Practicing", domain: "systems", relatedProjectSlugs: ["vocalis"] },
  { id: "networking", name: "Computer Networking", status: "Learning", domain: "systems", relatedProjectSlugs: [] },

  // AI Systems & Inference
  { id: "model-serving", name: "Model Serving", status: "Exploring", domain: "ai-systems", relatedProjectSlugs: [] },
  { id: "inference-pipelines", name: "AI Inference Pipelines", status: "Practicing", domain: "ai-systems", relatedProjectSlugs: ["vocalis"] },
  { id: "gpu-memory", name: "GPU Memory Management", status: "Exploring", domain: "ai-systems", relatedProjectSlugs: [] },
  { id: "kv-cache", name: "KV Cache", status: "Exploring", domain: "ai-systems", relatedProjectSlugs: [] },
  { id: "quantization", name: "Quantization", status: "Exploring", domain: "ai-systems", relatedProjectSlugs: [] },
  { id: "model-optimization", name: "Model Optimization", status: "Exploring", domain: "ai-systems", relatedProjectSlugs: [] },
  { id: "inference-latency", name: "Inference Latency", status: "Practicing", domain: "ai-systems", relatedProjectSlugs: ["vocalis"] },
  { id: "onnx", name: "ONNX Runtime", status: "Practicing", domain: "ai-systems", relatedProjectSlugs: ["vocalis"] },

  // Data & Backend
  { id: "sql", name: "SQL", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },
  { id: "sqlite", name: "SQLite", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },
  { id: "postgresql", name: "PostgreSQL", status: "Practicing", domain: "data-backend", relatedProjectSlugs: [] },
  { id: "supabase", name: "Supabase", status: "Applied", domain: "data-backend", relatedProjectSlugs: [] },
  { id: "fastapi", name: "FastAPI", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },
  { id: "flask", name: "Flask", status: "Applied", domain: "data-backend", relatedProjectSlugs: [] },
  { id: "react", name: "React", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },
  { id: "pydantic", name: "Pydantic", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },
  { id: "rest-apis", name: "REST APIs", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },
  { id: "data-processing", name: "Data Processing", status: "Applied", domain: "data-backend", relatedProjectSlugs: ["schematch"] },

  // Infrastructure
  { id: "docker", name: "Docker Fundamentals", status: "Learning", domain: "infrastructure", relatedProjectSlugs: [] },
  { id: "cloud-fundamentals", name: "Cloud Computing Fundamentals", status: "Exploring", domain: "infrastructure", relatedProjectSlugs: [] },
  { id: "app-deployment", name: "Application Deployment", status: "Practicing", domain: "infrastructure", relatedProjectSlugs: ["schematch"] },
  { id: "system-monitoring", name: "System Monitoring", status: "Practicing", domain: "infrastructure", relatedProjectSlugs: ["vocalis"] },
  { id: "mlops", name: "MLOps Fundamentals", status: "Exploring", domain: "infrastructure", relatedProjectSlugs: [] },
  { id: "version-control", name: "Version Control", status: "Applied", domain: "infrastructure", relatedProjectSlugs: ["vocalis", "schematch"] },
];
