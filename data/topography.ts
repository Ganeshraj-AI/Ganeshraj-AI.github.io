export type LearningStatus =
  | "Exploring"
  | "Learning"
  | "Practicing"
  | "Applied"
  | "Advanced";

export type ClusterTone = "blue" | "green" | "amber";

export interface TopographyNode {
  id: string;
  name: string;
  kind: "domain" | "concept";
  parentDomainId: string;
  parentDomainLabel: string;
  cluster: ClusterTone;
  description: string;
  relatedConceptIds: string[];
  relatedProjectSlugs: string[];
  status: LearningStatus;
  documentation: {
    title: string;
    sourceType: string;
    note: string;
  };
  trackHref?: string;
  x: number;
  y: number;
}

export interface TopographyEdge {
  source: string;
  target: string;
  label: string;
}

export const learningStatuses: LearningStatus[] = [
  "Exploring",
  "Learning",
  "Practicing",
  "Applied",
  "Advanced",
];

export const topographyNodes: TopographyNode[] = [
  // =========================================================
  // DOMAIN 1: PROGRAMMING & COMPUTER SCIENCE (blue)
  // =========================================================
  {
    id: "programming-cs",
    name: "Programming & CS",
    kind: "domain",
    parentDomainId: "programming-cs",
    parentDomainLabel: "Domain 1",
    cluster: "blue",
    description:
      "Core programming languages, computer science fundamentals, data structures, algorithms, and professional tooling.",
    relatedConceptIds: ["python", "data-structures", "algorithms", "git"],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Applied",
    documentation: {
      title: "Programming & Computer Science Domain",
      sourceType: "Domain Index",
      note: "Foundation domain covering Python, C/C++, algorithms, and development tooling.",
    },
    trackHref: undefined,
    x: 160,
    y: 200,
  },
  {
    id: "python",
    name: "Python",
    kind: "concept",
    parentDomainId: "programming-cs",
    parentDomainLabel: "Programming & CS",
    cluster: "blue",
    description:
      "Primary programming language. Used across all ML, data, backend, and systems projects.",
    relatedConceptIds: ["data-structures", "algorithms", "machine-learning", "fastapi-concept"],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Applied",
    documentation: {
      title: "Python Applied in Projects",
      sourceType: "Project Evidence",
      note: "Used in Vocalis (audio pipeline, cross-thread queue handoff, ONNX Runtime) and SchemeMatch (FastAPI backend, ML pipeline).",
    },
    x: 80,
    y: 130,
  },
  {
    id: "data-structures",
    name: "Data Structures",
    kind: "concept",
    parentDomainId: "programming-cs",
    parentDomainLabel: "Programming & CS",
    cluster: "blue",
    description:
      "Arrays, queues, stacks, trees, hash maps. Foundational for algorithm design and systems work.",
    relatedConceptIds: ["algorithms", "python", "concurrency-concept"],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "Data Structures Study",
      sourceType: "Learning Note",
      note: "Queue-based handoff in the Vocalis audio pipeline: sounddevice callback enqueues 512-sample chunks, the main loop dequeues them. (Python's queue.Queue is unbounded here — no fixed capacity is set.)",
    },
    x: 55,
    y: 230,
  },
  {
    id: "algorithms",
    name: "Algorithms",
    kind: "concept",
    parentDomainId: "programming-cs",
    parentDomainLabel: "Programming & CS",
    cluster: "blue",
    description:
      "Algorithm design, complexity analysis, sorting, search, and optimization.",
    relatedConceptIds: ["data-structures", "optimization-concept", "machine-learning"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Algorithms & Complexity",
      sourceType: "Learning Note",
      note: "Currently practicing algorithmic problem solving alongside systems study.",
    },
    x: 110,
    y: 285,
  },
  {
    id: "git",
    name: "Git & GitHub",
    kind: "concept",
    parentDomainId: "programming-cs",
    parentDomainLabel: "Programming & CS",
    cluster: "blue",
    description:
      "Version control, branch management, pull requests, and collaborative development workflows.",
    relatedConceptIds: ["python", "version-control-infra"],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Applied",
    documentation: {
      title: "Git Applied",
      sourceType: "Project Evidence",
      note: "Used across GitHub repositories including Vocalis and SchemeMatch.",
    },
    x: 220,
    y: 130,
  },
  {
    id: "c-lang",
    name: "C",
    kind: "concept",
    parentDomainId: "programming-cs",
    parentDomainLabel: "Programming & CS",
    cluster: "blue",
    description:
      "Systems programming language. Learning for understanding memory management, pointers, and low-level systems.",
    relatedConceptIds: ["memory-hierarchy", "cpu-architecture", "operating-systems-concept"],
    relatedProjectSlugs: [],
    status: "Learning",
    documentation: {
      title: "C Programming — Learning",
      sourceType: "Learning Note",
      note: "Studying C to better understand OS internals, memory layout, and systems programming.",
    },
    x: 55,
    y: 320,
  },

  // =========================================================
  // DOMAIN 2: MATHEMATICAL FOUNDATIONS (amber)
  // =========================================================
  {
    id: "mathematical-foundations",
    name: "Mathematical Foundations",
    kind: "domain",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Domain 2",
    cluster: "amber",
    description:
      "Linear algebra, calculus, probability, statistics, and optimization — the mathematical foundations of machine learning.",
    relatedConceptIds: [
      "linear-algebra",
      "probability",
      "statistics-concept",
      "calculus",
    ],
    relatedProjectSlugs: ["schematch"],
    status: "Practicing",
    documentation: {
      title: "Mathematical Foundations Domain",
      sourceType: "Domain Index",
      note: "Core math for ML: vectors, matrices, gradients, probability distributions, and optimization.",
    },
    trackHref: undefined,
    x: 450,
    y: 130,
  },
  {
    id: "linear-algebra",
    name: "Linear Algebra",
    kind: "concept",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Mathematical Foundations",
    cluster: "amber",
    description:
      "Vectors, matrices, matrix multiplication, eigenvalues, SVD. Central to neural network computation.",
    relatedConceptIds: ["matrix-ops", "neural-networks-concept", "deep-learning-concept"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Linear Algebra for ML",
      sourceType: "Learning Note",
      note: "Studying with focus on ML applications: weight matrices, transformations, SVD for model compression.",
    },
    x: 360,
    y: 80,
  },
  {
    id: "matrix-ops",
    name: "Matrix Operations",
    kind: "concept",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Mathematical Foundations",
    cluster: "amber",
    description:
      "Matrix multiplication, transpose, inverse, dot products. Direct foundation of neural network layer computation.",
    relatedConceptIds: ["linear-algebra", "neural-networks-concept", "numpy-concept"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Matrix Operations",
      sourceType: "Learning Note",
      note: "Fundamental operation in every neural network forward pass.",
    },
    x: 390,
    y: 150,
  },
  {
    id: "probability",
    name: "Probability",
    kind: "concept",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Mathematical Foundations",
    cluster: "amber",
    description:
      "Probability distributions, Bayes theorem, conditional probability, random variables.",
    relatedConceptIds: ["statistics-concept", "machine-learning", "model-evaluation-concept"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Probability for ML",
      sourceType: "Learning Note",
      note: "Foundation for understanding model confidence, loss functions, and uncertainty.",
    },
    x: 470,
    y: 65,
  },
  {
    id: "statistics-concept",
    name: "Statistics",
    kind: "concept",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Mathematical Foundations",
    cluster: "amber",
    description:
      "Descriptive statistics, hypothesis testing, confidence intervals, regression analysis.",
    relatedConceptIds: ["probability", "machine-learning", "model-evaluation-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Practicing",
    documentation: {
      title: "Statistics Applied",
      sourceType: "Learning Note",
      note: "Applied in SchemeMatch for feature analysis and model evaluation.",
    },
    x: 540,
    y: 90,
  },
  {
    id: "calculus",
    name: "Calculus",
    kind: "concept",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Mathematical Foundations",
    cluster: "amber",
    description:
      "Derivatives, partial derivatives, chain rule, gradients. Foundation of backpropagation and optimization.",
    relatedConceptIds: ["optimization-concept", "deep-learning-concept"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Calculus for Deep Learning",
      sourceType: "Learning Note",
      note: "Chain rule and partial derivatives are the basis of backpropagation.",
    },
    x: 480,
    y: 185,
  },
  {
    id: "optimization-concept",
    name: "Optimization",
    kind: "concept",
    parentDomainId: "mathematical-foundations",
    parentDomainLabel: "Mathematical Foundations",
    cluster: "amber",
    description:
      "Gradient descent, stochastic gradient descent, Adam optimizer, learning rate schedules.",
    relatedConceptIds: ["calculus", "machine-learning", "deep-learning-concept"],
    relatedProjectSlugs: [],
    status: "Learning",
    documentation: {
      title: "Optimization in ML Training",
      sourceType: "Learning Note",
      note: "How neural networks learn by minimizing loss via gradient descent.",
    },
    x: 555,
    y: 160,
  },

  // =========================================================
  // DOMAIN 3: AI & MACHINE LEARNING (green)
  // =========================================================
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    kind: "domain",
    parentDomainId: "ai-ml",
    parentDomainLabel: "Domain 3",
    cluster: "green",
    description:
      "Machine learning, deep learning, neural networks, computer vision, model training and evaluation.",
    relatedConceptIds: [
      "machine-learning",
      "deep-learning-concept",
      "neural-networks-concept",
      "computer-vision-concept",
    ],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Applied",
    documentation: {
      title: "AI & Machine Learning Domain",
      sourceType: "Domain Index",
      note: "Primary domain with Applied project evidence across multiple repositories.",
    },
    trackHref: undefined,
    x: 440,
    y: 390,
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Supervised and unsupervised learning, model training pipelines, evaluation metrics, and scikit-learn.",
    relatedConceptIds: [
      "supervised-learning-concept",
      "deep-learning-concept",
      "model-evaluation-concept",
      "statistics-concept",
    ],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "Machine Learning — Applied",
      sourceType: "Project Evidence",
      note: "Logistic Regression in SchemeMatch; Random Forest, Logistic Regression and Decision Tree in Airline Satisfaction; XGBoost, Random Forest and Logistic Regression in SpaceDebris (last two README-reported).",
    },
    x: 350,
    y: 350,
  },
  {
    id: "supervised-learning-concept",
    name: "Supervised Learning",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Classification and regression with labeled data. Logistic regression, decision trees, random forests, XGBoost.",
    relatedConceptIds: ["machine-learning", "model-evaluation-concept", "statistics-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "Supervised Learning — Applied",
      sourceType: "Project Evidence",
      note: "Logistic Regression ranking in SchemeMatch. scikit-learn applied across multiple projects.",
    },
    x: 310,
    y: 420,
  },
  {
    id: "deep-learning-concept",
    name: "Deep Learning",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Neural network training, backpropagation, activation functions, batch normalization.",
    relatedConceptIds: ["neural-networks-concept", "calculus", "optimization-concept"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Deep Learning — Practicing",
      sourceType: "Learning Note",
      note: "Built feed-forward ANN for MNIST digit recognition. Studying CNNs and architectures.",
    },
    x: 415,
    y: 465,
  },
  {
    id: "neural-networks-concept",
    name: "Neural Networks",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Feed-forward networks, activation functions, layers, weights, forward and backward pass.",
    relatedConceptIds: ["deep-learning-concept", "linear-algebra", "matrix-ops"],
    relatedProjectSlugs: [],
    status: "Practicing",
    documentation: {
      title: "Neural Networks",
      sourceType: "Learning Note",
      note: "Implemented 784→128→64→10 ANN for MNIST with TensorFlow/Keras.",
    },
    x: 480,
    y: 445,
  },
  {
    id: "computer-vision-concept",
    name: "Computer Vision",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Image processing, CNNs, OpenCV, feature extraction, image classification.",
    relatedConceptIds: ["deep-learning-concept", "opencv-concept", "neural-networks-concept"],
    relatedProjectSlugs: [],
    status: "Applied",
    documentation: {
      title: "Computer Vision — Applied",
      sourceType: "Project Evidence",
      note: "OpenCV image analysis in FasalDrishti (plant disease detection). TensorFlow/Keras image classification for MNIST digit recognition.",
    },
    x: 540,
    y: 390,
  },
  {
    id: "numpy-concept",
    name: "NumPy",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Numerical computing with N-dimensional arrays. Foundation for scientific Python.",
    relatedConceptIds: ["machine-learning", "matrix-ops", "python"],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Applied",
    documentation: {
      title: "NumPy — Applied",
      sourceType: "Project Evidence",
      note: "Used for float32 audio frames in Vocalis, feature engineering in SchemeMatch, and other ML projects.",
    },
    x: 600,
    y: 350,
  },
  {
    id: "opencv-concept",
    name: "OpenCV",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Computer vision library for image processing, transformations, and feature detection.",
    relatedConceptIds: ["computer-vision-concept", "python"],
    relatedProjectSlugs: [],
    status: "Applied",
    documentation: {
      title: "OpenCV — Applied",
      sourceType: "Project Evidence",
      note: "Used in FasalDrishti (plant disease detection) for colour-space conversion and image analysis.",
    },
    x: 630,
    y: 420,
  },
  {
    id: "model-evaluation-concept",
    name: "Model Evaluation",
    kind: "concept",
    parentDomainId: "ai-ml",
    parentDomainLabel: "AI & Machine Learning",
    cluster: "green",
    description:
      "Accuracy, precision, recall, F1, confusion matrices, train/validation/test splits.",
    relatedConceptIds: ["machine-learning", "statistics-concept", "supervised-learning-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "Model Evaluation — Applied",
      sourceType: "Project Evidence",
      note: "metrics.json with evaluation results in SchemeMatch. Evaluation across multiple ML projects.",
    },
    x: 350,
    y: 490,
  },

  // =========================================================
  // DOMAIN 4: COMPUTER SYSTEMS & ARCHITECTURE (blue)
  // =========================================================
  {
    id: "computer-systems",
    name: "Computer Systems",
    kind: "domain",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Domain 4",
    cluster: "blue",
    description:
      "Computer organization, CPU and GPU architecture, memory hierarchy, operating systems, concurrency, and networking.",
    relatedConceptIds: [
      "cpu-architecture",
      "gpu-architecture",
      "memory-hierarchy",
      "operating-systems-concept",
    ],
    relatedProjectSlugs: ["vocalis"],
    status: "Learning",
    documentation: {
      title: "Computer Systems & Architecture Domain",
      sourceType: "Domain Index",
      note: "Currently studying. Practical context from the Vocalis audio pipeline and its callback/main-loop split.",
    },
    trackHref: undefined,
    x: 165,
    y: 475,
  },
  {
    id: "cpu-architecture",
    name: "CPU Architecture",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "Instruction pipeline, out-of-order execution, branch prediction, SIMD, and cache hierarchy.",
    relatedConceptIds: ["memory-hierarchy", "cache-memory", "gpu-architecture"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "CPU Architecture — Exploring",
      sourceType: "Learning Note",
      note: "Planning to study: pipeline stages, cache behavior, SIMD vectorization.",
    },
    x: 85,
    y: 430,
  },
  {
    id: "gpu-architecture",
    name: "GPU Architecture",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "GPU streaming multiprocessors, CUDA cores, VRAM, HBM, memory bandwidth and parallel throughput.",
    relatedConceptIds: ["cpu-architecture", "gpu-memory-concept", "ai-inference-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "GPU Architecture — Exploring",
      sourceType: "Learning Note",
      note: "Exploring GPU architecture to understand AI inference performance characteristics.",
    },
    x: 75,
    y: 505,
  },
  {
    id: "memory-hierarchy",
    name: "Memory Hierarchy",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "L1/L2/L3 cache, DRAM, storage, access latencies, and cache-line locality effects.",
    relatedConceptIds: ["cpu-architecture", "cache-memory", "operating-systems-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "Memory Hierarchy — Exploring",
      sourceType: "Learning Note",
      note: "Studying memory performance to understand why cache misses matter in ML code.",
    },
    x: 145,
    y: 545,
  },
  {
    id: "cache-memory",
    name: "Cache Memory",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "Cache line behavior, false sharing, cache-friendly data layouts, L1/L2/L3 hierarchy.",
    relatedConceptIds: ["memory-hierarchy", "cpu-architecture"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "Cache Memory — Exploring",
      sourceType: "Learning Note",
      note: "Cache line size, false sharing, and cache-friendly array layouts.",
    },
    x: 75,
    y: 590,
  },
  {
    id: "operating-systems-concept",
    name: "Operating Systems",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "Process management, memory management, file systems, system calls, and OS abstractions.",
    relatedConceptIds: ["processes-threads", "concurrency-concept", "linux-concept", "memory-hierarchy"],
    relatedProjectSlugs: ["vocalis"],
    status: "Learning",
    documentation: {
      title: "Operating Systems — Learning",
      sourceType: "Learning Note",
      note: "Studying OS fundamentals, with the Vocalis callback/main-loop split as a concrete example of execution contexts.",
    },
    x: 245,
    y: 530,
  },
  {
    id: "processes-threads",
    name: "Processes & Threads",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "Process isolation, thread creation, shared memory vs message passing, and scheduling.",
    relatedConceptIds: ["operating-systems-concept", "concurrency-concept", "linux-concept"],
    relatedProjectSlugs: ["vocalis"],
    status: "Learning",
    documentation: {
      title: "Processes & Threads — Learning",
      sourceType: "Project Evidence",
      note: "Vocalis exercises two execution contexts: PortAudio's internal callback thread and the Python main loop, handing audio across via queue.Queue. No multiprocessing is used.",
    },
    x: 215,
    y: 595,
  },
  {
    id: "concurrency-concept",
    name: "Concurrency",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "Thread synchronization, locks, queues, race conditions, and concurrent design patterns.",
    relatedConceptIds: ["processes-threads", "operating-systems-concept", "inference-pipelines"],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "Concurrency — Practicing",
      sourceType: "Project Evidence",
      note: "Cross-thread handoff in Vocalis: the PortAudio callback thread enqueues chunks while the main loop dequeues and runs inference. queue.Queue provides the synchronization — no explicit locks are taken anywhere in the codebase.",
    },
    x: 275,
    y: 585,
  },
  {
    id: "linux-concept",
    name: "Linux Fundamentals",
    kind: "concept",
    parentDomainId: "computer-systems",
    parentDomainLabel: "Computer Systems",
    cluster: "blue",
    description:
      "Linux command line, file system navigation, process management, shell scripting basics.",
    relatedConceptIds: ["operating-systems-concept", "processes-threads"],
    relatedProjectSlugs: [],
    status: "Learning",
    documentation: {
      title: "Linux Fundamentals — Learning",
      sourceType: "Learning Note",
      note: "Learning Linux for systems programming and understanding OS internals.",
    },
    x: 155,
    y: 635,
  },

  // =========================================================
  // DOMAIN 5: AI SYSTEMS & INFERENCE ENGINEERING (blue)
  // =========================================================
  {
    id: "ai-inference-domain",
    name: "AI Systems & Inference",
    kind: "domain",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "Domain 5",
    cluster: "blue",
    description:
      "Model serving, inference pipelines, GPU memory management, quantization, KV cache, batching, and AI system optimization.",
    relatedConceptIds: [
      "ai-inference-concept",
      "inference-pipelines",
      "gpu-memory-concept",
      "quantization-concept",
      "kv-cache-concept",
    ],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "AI Systems & Inference Engineering Domain",
      sourceType: "Domain Index",
      note: "Practical exposure from Vocalis multi-stage inference pipeline. Deeper concepts being explored.",
    },
    trackHref: undefined,
    x: 765,
    y: 495,
  },
  {
    id: "inference-pipelines",
    name: "AI Inference Pipelines",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "End-to-end inference pipelines: preprocessing, model execution, postprocessing, and output handling.",
    relatedConceptIds: ["ai-inference-concept", "concurrency-concept", "onnx-concept"],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "Inference Pipelines — Practicing",
      sourceType: "Project Evidence",
      note: "Vocalis implements a 3-model sequential inference pipeline with thread-safe handoffs.",
    },
    x: 755,
    y: 425,
  },
  {
    id: "ai-inference-concept",
    name: "Model Serving",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "Serving trained models: request handling, batching, latency/throughput trade-offs.",
    relatedConceptIds: ["inference-pipelines", "batching-concept", "quantization-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "Model Serving — Exploring",
      sourceType: "Learning Note",
      note: "Planning to study production model serving patterns after inference fundamentals.",
    },
    x: 910,
    y: 495,
  },
  {
    id: "onnx-concept",
    name: "ONNX Runtime",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "ONNX model format and runtime for cross-platform, optimized inference outside of PyTorch.",
    relatedConceptIds: ["inference-pipelines", "model-optimization-concept"],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "ONNX Runtime — Practicing",
      sourceType: "Project Evidence",
      note: "OpenWakeWord uses ONNX Runtime for wake-word inference in Vocalis.",
    },
    x: 750,
    y: 560,
  },
  {
    id: "quantization-concept",
    name: "Quantization",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "Reducing model weight precision (FP32→FP16→INT8→INT4) to reduce memory and improve inference speed.",
    relatedConceptIds: ["model-optimization-concept", "gpu-memory-concept", "ai-inference-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "Quantization — Exploring",
      sourceType: "Learning Note",
      note: "Planning to study: post-training quantization, INT8 calibration, accuracy trade-offs.",
    },
    x: 925,
    y: 555,
  },
  {
    id: "kv-cache-concept",
    name: "KV Cache",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "Key-value caching in transformer inference. Avoids recomputing attention for already-seen tokens.",
    relatedConceptIds: ["gpu-memory-concept", "ai-inference-concept", "memory-hierarchy"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "KV Cache — Exploring",
      sourceType: "Learning Note",
      note: "Exploring KV cache mechanics as part of AI systems engineering study direction.",
    },
    x: 880,
    y: 430,
  },
  {
    id: "gpu-memory-concept",
    name: "GPU Memory Management",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "VRAM allocation, HBM bandwidth, memory-bound vs compute-bound inference, and memory budgeting.",
    relatedConceptIds: ["gpu-architecture", "kv-cache-concept", "quantization-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "GPU Memory Management — Exploring",
      sourceType: "Learning Note",
      note: "Planning to study: VRAM budgeting, memory bandwidth constraints on inference.",
    },
    x: 840,
    y: 590,
  },
  {
    id: "inference-latency",
    name: "Inference Latency",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "End-to-end latency in inference pipelines, real-time requirements, latency vs throughput trade-offs.",
    relatedConceptIds: ["inference-pipelines", "ai-inference-concept", "batching-concept"],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "Inference Latency — Practicing",
      sourceType: "Project Evidence",
      note: "Vocalis pipeline latency studied: ~32ms audio chunk size chosen for real-time response.",
    },
    x: 735,
    y: 635,
  },
  {
    id: "batching-concept",
    name: "Batching",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "Static and dynamic batching strategies to increase GPU utilization during inference.",
    relatedConceptIds: ["ai-inference-concept", "inference-latency", "gpu-memory-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "Batching — Exploring",
      sourceType: "Learning Note",
      note: "Will study: continuous batching, chunked prefill, iteration-level scheduling.",
    },
    x: 995,
    y: 485,
  },
  {
    id: "model-optimization-concept",
    name: "Model Optimization",
    kind: "concept",
    parentDomainId: "ai-inference-domain",
    parentDomainLabel: "AI Systems & Inference",
    cluster: "blue",
    description:
      "Techniques to make inference faster: quantization, pruning, kernel fusion, graph optimization.",
    relatedConceptIds: ["quantization-concept", "onnx-concept", "ai-inference-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "Model Optimization — Exploring",
      sourceType: "Learning Note",
      note: "Exploring model optimization as part of AI systems engineering direction.",
    },
    x: 1005,
    y: 590,
  },

  // =========================================================
  // DOMAIN 6: DATA & BACKEND ENGINEERING (green)
  // =========================================================
  {
    id: "data-backend",
    name: "Data & Backend Engineering",
    kind: "domain",
    parentDomainId: "data-backend",
    parentDomainLabel: "Domain 6",
    cluster: "green",
    description:
      "SQL, databases, REST APIs, FastAPI, Flask, React, data processing and backend architecture.",
    relatedConceptIds: ["fastapi-concept", "sql-concept", "rest-apis-concept", "pydantic-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "Data & Backend Engineering Domain",
      sourceType: "Domain Index",
      note: "Applied domain with project evidence: FastAPI and React in SchemeMatch; SQLite and Supabase in Farmscan, datastraw-crm, and Kaizen.",
    },
    trackHref: undefined,
    x: 825,
    y: 215,
  },
  {
    id: "fastapi-concept",
    name: "FastAPI",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "Python web framework for building REST APIs with automatic validation and OpenAPI documentation.",
    relatedConceptIds: ["pydantic-concept", "rest-apis-concept", "python"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "FastAPI — Applied",
      sourceType: "Project Evidence",
      note: "FastAPI backend in SchemeMatch and datastraw-crm projects.",
    },
    x: 720,
    y: 180,
  },
  {
    id: "pydantic-concept",
    name: "Pydantic",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "Python data validation library using type annotations. Used for API schemas and data validation.",
    relatedConceptIds: ["fastapi-concept", "python"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "Pydantic — Applied",
      sourceType: "Project Evidence",
      note: "Pydantic schemas for all API requests and responses in SchemeMatch.",
    },
    x: 785,
    y: 130,
  },
  {
    id: "rest-apis-concept",
    name: "REST APIs",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "RESTful API design, HTTP methods, status codes, request/response patterns.",
    relatedConceptIds: ["fastapi-concept", "flask-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "REST APIs — Applied",
      sourceType: "Project Evidence",
      note: "JSON endpoints in SchemeMatch (/health, /schemes, /profile, /recommend) and Flask routes in social-media-analyzer.",
    },
    x: 895,
    y: 145,
  },
  {
    id: "sql-concept",
    name: "SQL & Databases",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "SQL queries, schema design, SQLite, PostgreSQL, Supabase.",
    relatedConceptIds: ["data-processing-concept", "fastapi-concept"],
    relatedProjectSlugs: [],
    status: "Applied",
    documentation: {
      title: "SQL & Databases — Applied",
      sourceType: "Project Evidence",
      note: "SQLite in Farmscan and datastraw-crm (SQLAlchemy). Supabase in Kaizen. SchemeMatch deliberately stores schemes in CSV, not a database.",
    },
    x: 965,
    y: 200,
  },
  {
    id: "flask-concept",
    name: "Flask",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "Python micro web framework for building backend services and web applications.",
    relatedConceptIds: ["rest-apis-concept", "python"],
    relatedProjectSlugs: [],
    status: "Applied",
    documentation: {
      title: "Flask — Applied",
      sourceType: "Project Evidence",
      note: "Used in Farmscan, FasalDrishti, social-media-analyzer.",
    },
    x: 955,
    y: 275,
  },
  {
    id: "data-processing-concept",
    name: "Data Processing",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "Data cleaning, feature engineering, transformation pipelines using Pandas and NumPy.",
    relatedConceptIds: ["machine-learning", "numpy-concept", "sql-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "Data Processing — Applied",
      sourceType: "Project Evidence",
      note: "Feature engineering in SchemeMatch ML pipeline. Pandas/NumPy across all data projects.",
    },
    x: 840,
    y: 295,
  },
  {
    id: "react-concept",
    name: "React",
    kind: "concept",
    parentDomainId: "data-backend",
    parentDomainLabel: "Data & Backend Engineering",
    cluster: "green",
    description:
      "React component-based frontend framework. Used with Vite and Tailwind CSS.",
    relatedConceptIds: ["rest-apis-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Applied",
    documentation: {
      title: "React — Applied",
      sourceType: "Project Evidence",
      note: "React frontend in SchemeMatch (Vite + Tailwind), datastraw-crm, and Kaizen.",
    },
    x: 725,
    y: 285,
  },

  // =========================================================
  // DOMAIN 7: INFRASTRUCTURE & DEPLOYMENT (amber)
  // =========================================================
  {
    id: "infrastructure",
    name: "Infrastructure & Deployment",
    kind: "domain",
    parentDomainId: "infrastructure",
    parentDomainLabel: "Domain 7",
    cluster: "amber",
    description:
      "Docker, cloud deployment, application hosting, system monitoring, MLOps fundamentals, and version control.",
    relatedConceptIds: ["docker-concept", "app-deployment-concept", "system-monitoring-concept"],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Practicing",
    documentation: {
      title: "Infrastructure & Deployment Domain",
      sourceType: "Domain Index",
      note: "Practical deployment experience from Vercel deployments. Learning Docker and cloud fundamentals.",
    },
    trackHref: undefined,
    x: 520,
    y: 565,
  },
  {
    id: "docker-concept",
    name: "Docker Fundamentals",
    kind: "concept",
    parentDomainId: "infrastructure",
    parentDomainLabel: "Infrastructure & Deployment",
    cluster: "amber",
    description:
      "Container fundamentals, Dockerfile, image builds, container networking.",
    relatedConceptIds: ["app-deployment-concept", "linux-concept"],
    relatedProjectSlugs: [],
    status: "Learning",
    documentation: {
      title: "Docker — Learning",
      sourceType: "Learning Note",
      note: "Learning containerization for consistent deployment environments.",
    },
    x: 395,
    y: 605,
  },
  {
    id: "app-deployment-concept",
    name: "Application Deployment",
    kind: "concept",
    parentDomainId: "infrastructure",
    parentDomainLabel: "Infrastructure & Deployment",
    cluster: "amber",
    description:
      "Deploying web applications to cloud platforms. Vercel deployments for React apps.",
    relatedConceptIds: ["docker-concept", "react-concept"],
    relatedProjectSlugs: ["schematch"],
    status: "Practicing",
    documentation: {
      title: "Application Deployment — Practicing",
      sourceType: "Project Evidence",
      note: "Live Vercel deployments: datastraw-crm-seven.vercel.app, kaizen-sable.vercel.app.",
    },
    x: 525,
    y: 638,
  },
  {
    id: "system-monitoring-concept",
    name: "System Monitoring",
    kind: "concept",
    parentDomainId: "infrastructure",
    parentDomainLabel: "Infrastructure & Deployment",
    cluster: "amber",
    description:
      "Monitoring system resources, process metrics, CPU and memory usage.",
    relatedConceptIds: ["operating-systems-concept", "inference-latency"],
    relatedProjectSlugs: ["vocalis"],
    status: "Practicing",
    documentation: {
      title: "System Monitoring — Practicing",
      sourceType: "Project Evidence",
      note: "vocalis/monitoring/metrics.py uses psutil to track system metrics during inference.",
    },
    x: 635,
    y: 590,
  },
  {
    id: "version-control-infra",
    name: "Version Control",
    kind: "concept",
    parentDomainId: "infrastructure",
    parentDomainLabel: "Infrastructure & Deployment",
    cluster: "amber",
    description:
      "Git branching strategy, commit discipline, repository organization.",
    relatedConceptIds: ["git", "app-deployment-concept"],
    relatedProjectSlugs: ["vocalis", "schematch"],
    status: "Applied",
    documentation: {
      title: "Version Control — Applied",
      sourceType: "Project Evidence",
      note: "Public GitHub repositories including Vocalis and SchemeMatch maintained with structured documentation and tests.",
    },
    x: 410,
    y: 668,
  },
  {
    id: "mlops-concept",
    name: "MLOps Fundamentals",
    kind: "concept",
    parentDomainId: "infrastructure",
    parentDomainLabel: "Infrastructure & Deployment",
    cluster: "amber",
    description:
      "ML pipeline reproducibility, model versioning, experiment tracking basics.",
    relatedConceptIds: ["model-evaluation-concept", "docker-concept", "data-processing-concept"],
    relatedProjectSlugs: [],
    status: "Exploring",
    documentation: {
      title: "MLOps — Exploring",
      sourceType: "Learning Note",
      note: "Will explore MLOps tooling as AI systems engineering focus deepens.",
    },
    x: 645,
    y: 665,
  },
];

export const topographyEdges: TopographyEdge[] = [
  // Programming → AI/ML connections
  { source: "python", target: "machine-learning", label: "powers" },
  { source: "python", target: "data-structures", label: "implements" },
  { source: "data-structures", target: "algorithms", label: "enables" },
  { source: "algorithms", target: "machine-learning", label: "underlies" },

  // Math → AI/ML connections
  { source: "linear-algebra", target: "matrix-ops", label: "includes" },
  { source: "matrix-ops", target: "neural-networks-concept", label: "computes" },
  { source: "probability", target: "statistics-concept", label: "grounds" },
  { source: "statistics-concept", target: "machine-learning", label: "evaluates" },
  { source: "calculus", target: "optimization-concept", label: "enables" },
  { source: "optimization-concept", target: "deep-learning-concept", label: "trains" },
  { source: "linear-algebra", target: "neural-networks-concept", label: "represents" },

  // AI/ML internal connections
  { source: "machine-learning", target: "supervised-learning-concept", label: "includes" },
  { source: "machine-learning", target: "deep-learning-concept", label: "extends to" },
  { source: "deep-learning-concept", target: "neural-networks-concept", label: "uses" },
  { source: "neural-networks-concept", target: "computer-vision-concept", label: "powers" },
  { source: "computer-vision-concept", target: "opencv-concept", label: "uses" },
  { source: "numpy-concept", target: "machine-learning", label: "enables" },
  { source: "supervised-learning-concept", target: "model-evaluation-concept", label: "requires" },

  // Systems connections
  { source: "cpu-architecture", target: "memory-hierarchy", label: "depends on" },
  { source: "memory-hierarchy", target: "cache-memory", label: "includes" },
  { source: "cpu-architecture", target: "gpu-architecture", label: "contrasts with" },
  { source: "operating-systems-concept", target: "processes-threads", label: "manages" },
  { source: "processes-threads", target: "concurrency-concept", label: "enables" },
  { source: "linux-concept", target: "operating-systems-concept", label: "implements" },

  // AI Inference connections
  { source: "gpu-architecture", target: "gpu-memory-concept", label: "has" },
  { source: "gpu-memory-concept", target: "kv-cache-concept", label: "hosts" },
  { source: "kv-cache-concept", target: "ai-inference-concept", label: "accelerates" },
  { source: "quantization-concept", target: "model-optimization-concept", label: "is a form of" },
  { source: "quantization-concept", target: "gpu-memory-concept", label: "reduces" },
  { source: "inference-pipelines", target: "inference-latency", label: "determines" },
  { source: "inference-pipelines", target: "onnx-concept", label: "uses" },
  { source: "concurrency-concept", target: "inference-pipelines", label: "coordinates" },
  { source: "ai-inference-concept", target: "batching-concept", label: "optimized by" },
  { source: "model-optimization-concept", target: "onnx-concept", label: "exported to" },

  // Cross-domain connections
  { source: "memory-hierarchy", target: "gpu-memory-concept", label: "extends to GPU" },
  { source: "data-processing-concept", target: "machine-learning", label: "feeds" },
  { source: "fastapi-concept", target: "rest-apis-concept", label: "implements" },
  { source: "pydantic-concept", target: "fastapi-concept", label: "validates in" },
  { source: "sql-concept", target: "data-processing-concept", label: "enables" },
  { source: "app-deployment-concept", target: "docker-concept", label: "uses" },
  { source: "system-monitoring-concept", target: "inference-latency", label: "tracks" },
  { source: "mlops-concept", target: "model-evaluation-concept", label: "operationalizes" },
  { source: "version-control-infra", target: "app-deployment-concept", label: "enables" },
  { source: "data-processing-concept", target: "supervised-learning-concept", label: "prepares for" },
];

export const domainHubIds: string[] = topographyNodes
  .filter((node) => node.kind === "domain")
  .map((node) => node.id);

export const topographyNodeMap: Record<string, TopographyNode> = topographyNodes.reduce(
  (acc, node) => {
    acc[node.id] = node;
    return acc;
  },
  {} as Record<string, TopographyNode>
);

export const clusterLabels: Record<ClusterTone, string> = {
  blue: "Systems & Inference",
  green: "AI & Data",
  amber: "Math & Infrastructure",
};
