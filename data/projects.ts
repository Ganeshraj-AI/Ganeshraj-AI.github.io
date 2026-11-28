export interface EngineeringDecision {
  decision: string;
  alternatives: string;
  rationale: string;
  tradeoff: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  name: string;
  subtitle: string;
  category:
    | "AI / Machine Learning"
    | "Computer Vision"
    | "Systems Engineering"
    | "Data Engineering";
  shortDescription: string;
  year: string;
  status: string;
  schematicType: "voice" | "eligibility" | "retrieval" | "vision" | "ringbuffer" | "pipeline";
  technologies: string[];
  topographyIds: string[];
  githubUrl: string;
  githubLabel: string;
  demoLabel?: string;
  demoUrl?: string;
  problem: string;
  architecture: {
    summary: string;
    layers: { name: string; interfaces: string; responsibility: string }[];
  };
  technicalStack: { layer: string; items: string[] }[];
  implementation: {
    summary: string;
    filename: string;
    language: string;
    code: string;
  };
  engineeringDecisions: EngineeringDecision[];
  results: {
    disclaimer: string;
    metrics: { label: string; value: string; note: string }[];
  };
  limitations: string[];
  futureWork: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "vocalis",
    number: "01",
    name: "Vocalis",
    subtitle: "Offline Low-Latency Voice Activation Engine",
    category: "AI / Machine Learning",
    shortDescription:
      "A fully offline voice assistant that gates a three-model cascade — Silero VAD → OpenWakeWord → faster-whisper — behind a cost-ordered pipeline, then routes transcribed text through a blacklist + whitelist command layer that never hands raw speech to a shell.",
    year: "2025",
    status: "Functional",
    schematicType: "voice",
    technologies: [
      "Python",
      "sounddevice",
      "Silero VAD",
      "OpenWakeWord",
      "ONNX Runtime",
      "faster-whisper",
      "psutil",
      "PyTorch",
    ],
    topographyIds: [
      "inference-pipelines",
      "concurrency-concept",
      "processes-threads",
      "operating-systems-concept",
      "machine-learning",
      "inference-latency",
      "onnx-concept",
      "system-monitoring-concept",
      "python",
    ],
    githubUrl:
      "https://github.com/Ganeshraj-AI/Vocalis-Low-Latency-Voice-Activation-Engine",
    githubLabel:
      "github.com/Ganeshraj-AI/Vocalis-Low-Latency-Voice-Activation-Engine",
    problem:
      "A voice assistant that never phones home has to do everything on the local machine: detect speech, detect a wake word, transcribe audio, understand the intent, and act on it — all while the microphone keeps recording. The hard part is that transcription is expensive (hundreds of milliseconds) and audio capture is unforgiving (any stall drops frames). Run STT on every frame and the machine melts; block the audio callback during inference and the stream overflows. The design goal stated in the repo is narrow and honest: listen only when necessary, understand locally, and execute only what has been explicitly allowed.",
    architecture: {
      summary:
        "A cost-ordered cascade driven by an explicit state machine in app.py. Audio arrives on a sounddevice callback thread and is only ever copied into a thread-safe queue — no model inference runs inside the callback. The main loop drains that queue and walks the state machine: IDLE → WAKE_WORD_DETECTED → LISTENING → RECORDING → TRANSCRIBING → UNDERSTANDING → EXECUTING → RESULT → IDLE. Each stage is cheaper than the next, so silence is discarded by VAD before the wake-word model runs, and the wake word gates the far more expensive STT. Recognised text is parsed by a rule-based layer that blacklists dangerous phrases first, then matches only registered aliases, and an executor that resolves a target key to a fixed executable path — raw transcript text is never passed to a shell.",
      layers: [
        {
          name: "01. Audio Capture (vocalis/audio/microphone.py)",
          interfaces: "sounddevice callback thread → queue.Queue",
          responsibility:
            "Captures 16 kHz mono float32 audio in 512-sample (~32 ms) blocks. The callback flattens each block and enqueues it; it never blocks and never runs a model. The main loop pulls chunks with a timeout.",
        },
        {
          name: "02. Voice Activity Detection (vocalis/vad/detector.py)",
          interfaces: "audio chunks → speech / silence",
          responsibility:
            "Silero VAD (via PyTorch) at a 0.5 threshold. Silent frames loop straight back to idle and never reach the more expensive stages — this filter is what makes the latency budget work.",
        },
        {
          name: "03. Wake-Word Detection (vocalis/wakeword/detector.py)",
          interfaces: "speech segments → activation signal",
          responsibility:
            'OpenWakeWord (ONNX Runtime) listens for "hey_jarvis" at a 0.5 threshold. Until it fires, nothing downstream runs.',
        },
        {
          name: "04. Speech-to-Text (vocalis/stt/detector.py)",
          interfaces: "recorded audio → transcript text",
          responsibility:
            "faster-whisper `tiny.en` running locally with int8 quantisation on CPU. Only reached after VAD and the wake word have both passed.",
        },
        {
          name: "05. Command layer (vocalis/commands/)",
          interfaces: "transcript → validated intent → system action",
          responsibility:
            "parser.py normalises text (lowercase, strip punctuation, strip filler phrases), applies a blacklist, then matches registry aliases into an intent + target. executor.py maps that target key to a fixed executable and launches it with a list-form argv — the parser and executor are separate modules by design.",
        },
        {
          name: "06. Observability (vocalis/monitoring/metrics.py)",
          interfaces: "perf_counter spans → terminal dashboard",
          responsibility:
            "Wraps every stage with timing and samples per-process CPU/RSS via psutil, rendered into a non-flickering ANSI dashboard so latency can be read while the engine runs.",
        },
      ],
    },
    technicalStack: [
      {
        layer: "Audio & Real-time",
        items: [
          "sounddevice (PortAudio callback thread)",
          "NumPy",
          "queue.Queue handoff",
        ],
      },
      {
        layer: "AI Inference (all local)",
        items: [
          "Silero VAD (PyTorch)",
          "OpenWakeWord (onnxruntime)",
          "faster-whisper tiny.en (int8, CPU)",
        ],
      },
      {
        layer: "Command & Monitoring",
        items: [
          "Rule-based CommandParser + whitelist executor",
          "psutil CPU/RSS sampling",
        ],
      },
      {
        layer: "Testing",
        items: ["unittest — tests/test_commands.py"],
      },
    ],
    implementation: {
      summary:
        "The capture side is deliberately the thinnest part of the system: the sounddevice callback does nothing but copy and enqueue, so PortAudio's real-time thread is never held up by inference. Everything else — VAD, wake word, STT, parsing, execution — runs sequentially on the single main loop, which drains the queue with a timeout and advances the SystemState enum (IDLE → WAKE_WORD_DETECTED → LISTENING → RECORDING → TRANSCRIBING → UNDERSTANDING → EXECUTING → RESULT). Chunk size (512 samples ≈ 32 ms at 16 kHz) keeps each block small enough that a late consumer doesn't back up the stream.",
      filename: "vocalis/audio/microphone.py",
      language: "python",
      code: `import queue
import sounddevice as sd
import numpy as np


class MicrophoneStream:
    def __init__(self, sample_rate: int = 16000, chunk_size: int = 512):
        self.sample_rate = sample_rate      # 16 kHz mono
        self.chunk_size = chunk_size        # 512 samples ≈ 32 ms
        self.audio_queue = queue.Queue()    # thread-safe handoff
        self.stream = None

    def _audio_callback(self, indata, frames, time_info, status):
        """Runs on sounddevice's background thread — must never block.

        indata has shape (frames, channels), e.g. (512, 1).
        We flatten it to a 1D float32 array of 512 samples.
        """
        chunk = indata.copy().flatten()
        self.audio_queue.put(chunk)         # main loop drains this

    def start(self):
        self.stream = sd.InputStream(
            samplerate=self.sample_rate,
            channels=1,          # mono
            dtype="float32",      # normalised to [-1.0, 1.0]
            blocksize=self.chunk_size,
            callback=self._audio_callback,
        )
        self.stream.start()

    def get_chunk(self, timeout: float = 1.0) -> np.ndarray:
        """Blocks until a chunk is available or the timeout elapses."""
        return self.audio_queue.get(timeout=timeout)`,
    },
    engineeringDecisions: [
      {
        decision:
          "Cost-ordered cascade: VAD → wake word → STT, with each stage gating the next",
        alternatives:
          "Running STT on all captured audio, or running all three models on every frame",
        rationale:
          "STT is ~100× more expensive than VAD. Putting the cheapest filter first means the expensive model only ever sees audio that is both speech and addressed to the assistant, which is the entire basis of the latency budget.",
        tradeoff:
          "A false negative at any gate is unrecoverable — if VAD misses the utterance, the later stages never see it.",
      },
      {
        decision:
          "Callback-only-enqueues capture, with all inference on the main loop",
        alternatives:
          "Running inference inside the audio callback, or spawning a worker thread per stage",
        rationale:
          "PortAudio callbacks that block cause dropouts. Copying into a queue keeps the real-time thread trivially fast, and a single consumer preserves the ordering the state machine depends on.",
        tradeoff:
          "An unbounded queue can silently grow if the consumer stalls; the design leans on the main loop always draining.",
      },
      {
        decision:
          "Blacklist-then-alias parsing, with parser and executor in separate modules",
        alternatives:
          "Passing recognised text straight to a shell, or interpreting commands with an LLM",
        rationale:
          "Security by construction: dangerous phrases are rejected first, only registered aliases can produce an intent, and the executor resolves a target key to a known executable with list-form argv. tests/test_commands.py asserts dangerous phrases are rejected.",
        tradeoff:
          "Fixed vocabulary — adding a command means editing the registry, not just talking to the assistant.",
      },
      {
        decision:
          "Rule-based intent layer instead of an LLM for understanding",
        alternatives: "An on-device or cloud LLM for free-form command interpretation",
        rationale:
          "The repo states it plainly: a fixed rule set keeps supported actions predictable and controlled, which is what you want when the output is system execution rather than prose.",
        tradeoff:
          "No paraphrasing or multi-step commands; users must stay within known phrasings.",
      },
      {
        decision: "Everything runs locally — no cloud API anywhere in the pipeline",
        alternatives: "Cloud STT or hosted wake-word services",
        rationale:
          "Privacy by default, no network round-trip in the latency budget, and the engine keeps working with the network unplugged.",
        tradeoff:
          "Bounded by local CPU: the small `tiny.en` model is a compromise between accuracy and speed.",
      },
    ],
    results: {
      disclaimer:
        "Latency figures below are self-measured on my own machine and recorded in the project README — no benchmark script, CI job, or logged artefacts are committed, and no independent party has reproduced them. Treat them as observed behaviour on my hardware, not guaranteed specifications.",
      metrics: [
        {
          label: "End-to-end activation → action",
          value: "~500–700 ms",
          note:
            "README-reported, measured locally. The repo explicitly notes that real performance depends on hardware, model configuration, and command length.",
        },
        {
          label: "Per-stage latency (README)",
          value: "VAD ~0.5–1.5 ms · wake ~2–4.5 ms · STT ~200–420 ms",
          note:
            "Parsing ~1–3 ms and execution ~10–45 ms. STT dominates the budget, which is exactly why the cascade gates it.",
        },
        {
          label: "Audio block size",
          value: "512 samples @ 16 kHz ≈ 32 ms",
          note:
            "Fixed in MicrophoneStream; satisfies Silero VAD's minimum context while keeping each block small.",
        },
        {
          label: "Test coverage",
          value: "Command layer only",
          note:
            "tests/test_commands.py covers parsing, normalisation, and the security whitelist. VAD, wake word, and STT have no automated tests.",
        },
        {
          label: "Dependencies",
          value: "8 runtime packages, zero network calls",
          note:
            "sounddevice, numpy, psutil, silero-vad, torch, openwakeword, onnxruntime, faster-whisper — verified against requirements.txt.",
        },
      ],
    },
    limitations: [
      "Windows-oriented: the executor targets Windows executables (notepad.exe, explorer-style folder targets), so it is not portable to macOS/Linux as written.",
      "Latency numbers are self-reported from the README with no committed logs or CI to reproduce them.",
      "Fixed wake word ('hey_jarvis') and a small static command registry — roughly a dozen whitelisted actions.",
      "`tiny.en` transcription quality is limited; larger models would be more accurate but blow the latency budget on CPU.",
      "Unit tests cover only the command layer — VAD, wake word, and STT integration are untested.",
      "No live demo or hosted playground; it runs locally against a real microphone.",
    ],
    futureWork: [
      "Not yet done: CI that re-runs and records the latency numbers instead of asserting them in prose.",
      "Not yet done: integration tests driven by recorded audio fixtures, so the full cascade can be tested without a microphone.",
      "Not yet done: an extensible command-registration API — today commands live in a static registry table.",
      "Not yet done: a larger selectable STT model for accuracy when the machine can afford it.",
      "Not yet done: non-Windows executor backends.",
    ],
  },
  {
    slug: "schematch",
    number: "02",
    name: "SchemeMatch",
    subtitle: "Government Scheme Discovery with Rules for Elimination, ML for Ranking",
    category: "AI / Machine Learning",
    shortDescription:
      "A full-stack prototype that pairs a deterministic eligibility rule engine with a Logistic Regression ranker. Rules eliminate schemes a user definitively fails; a 14-dim feature vector with three-valued encoding then orders the survivors, blended 0.85/0.15 with a match ratio and tie-broken deterministically so the same profile always yields the same list.",
    year: "2025",
    status: "Functional",
    schematicType: "eligibility",
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "scikit-learn",
      "Logistic Regression",
      "React",
      "Vite",
      "Tailwind CSS",
      "pytest",
      "NumPy",
      "Pandas",
    ],
    topographyIds: [
      "machine-learning",
      "supervised-learning-concept",
      "fastapi-concept",
      "rest-apis-concept",
      "pydantic-concept",
      "data-processing-concept",
      "model-evaluation-concept",
      "statistics-concept",
      "react-concept",
      "python",
    ],
    githubUrl: "https://github.com/Ganeshraj-AI/SchemeMatch",
    githubLabel: "github.com/Ganeshraj-AI/SchemeMatch",
    problem:
      "Indian government welfare and scholarship schemes each carry their own eligibility rules — income ceilings, age bands, category, occupation, rurality, student status — written in legal language and scattered across sites. A pure ML model will happily rank a scheme the user is plainly ineligible for; a pure rule engine can say yes or no but cannot tell you which of the surviving schemes is most worth applying to. The system needed hard correctness guarantees at one end and useful ordering at the other, plus an honest answer to 'why did this show up?'",
    architecture: {
      summary:
        "A two-layer pipeline where each layer does only the thing it is good at. A Pydantic-validated profile goes into a deterministic rule engine (backend/services/eligibility.py) that returns ELIGIBLE / NOT_ELIGIBLE / UNKNOWN with reasons — NOT_ELIGIBLE schemes are dropped before any scoring. Survivors are featurised into a 14-dimensional vector (13 condition matches plus a match_ratio) by feature_engineering.py, scored by a pickled Logistic Regression, blended 0.85·model + 0.15·match_ratio, then ordered by a four-key deterministic comparator. The output carries 'why it matches' alongside 'things to verify' and a standing disclaimer that the score estimates profile relevance, not legal eligibility.",
      layers: [
        {
          name: "01. Input validation (backend/models/schemas.py)",
          interfaces: "HTTP POST → Pydantic UserProfile",
          responsibility:
            "Typed validation of every profile field before any processing; malformed input never reaches the rule engine.",
        },
        {
          name: "02. Eligibility rule engine (backend/services/eligibility.py)",
          interfaces: "UserProfile → ELIGIBLE / NOT_ELIGIBLE / UNKNOWN + reasons",
          responsibility:
            "13.8 KB of explicit, auditable per-scheme conditions. This is the correctness gate: it eliminates, it never ranks.",
        },
        {
          name: "03. Feature engineering (backend/services/feature_engineering.py)",
          interfaces: "profile + scheme → 14-dim vector",
          responsibility:
            "Fixed FEATURE_ORDER for train/serve parity. Three-valued encoding: matched = 1.0, unknown = 0.5, failed = 0.0.",
        },
        {
          name: "04. ML scoring + blending (backend/services/recommender.py)",
          interfaces: "vector → P(match) → blended score",
          responsibility:
            "Logistic Regression probability blended with match_ratio at 0.85/0.15, then a four-key sort (score, num_matching, match_ratio, scheme_id) that keeps ordering stable across runs.",
        },
        {
          name: "05. REST API (backend/main.py)",
          interfaces:
            "GET /health · GET /schemes · GET /schemes/{id} · POST /profile · POST /recommend",
          responsibility:
            "Orchestrates filter → score → rank → explain, and returns the eligibility disclaimer in the response itself.",
        },
        {
          name: "06. React frontend (frontend/src/)",
          interfaces: "Vite SPA → FastAPI",
          responsibility:
            "Profile form, ranked SchemeCard list, and a SchemeDetail view showing matched conditions versus things to verify.",
        },
      ],
    },
    technicalStack: [
      {
        layer: "Backend & API",
        items: ["Python", "FastAPI", "Pydantic", "uvicorn", "httpx (tests)"],
      },
      {
        layer: "Machine Learning",
        items: [
          "scikit-learn",
          "Logistic Regression",
          "NumPy",
          "Pandas",
          "pickle (model.pkl)",
        ],
      },
      {
        layer: "Data",
        items: [
          "backend/data/schemes.csv — 32 curated sample schemes",
          "backend/ml/metrics.json — committed training artefact",
        ],
      },
      {
        layer: "Frontend",
        items: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      },
      {
        layer: "Testing",
        items: [
          "pytest",
          "tests/test_api.py",
          "tests/test_eligibility.py",
          "tests/test_ml_ranking.py",
        ],
      },
    ],
    implementation: {
      summary:
        "Feature engineering is where the design's care shows. Every scheme condition becomes one of three values rather than a boolean, so a user who left a field blank is encoded as 0.5 instead of being silently treated as a failure — missing information degrades the score instead of falsely eliminating relevance. The feature order is a single constant imported by both train.py and predict.py so training and serving can never drift, and tests/test_ml_ranking.py::test_unknown_encoded_as_half asserts the encoding directly. Training generates ~600 synthetic profiles across 32 schemes (15,360 train / 3,840 test pairs) with 5% label noise so the model cannot simply memorise the rules it is being compared against.",
      filename: "backend/ml/train.py",
      language: "python",
      code: `# Three-valued feature encoding — the core of the featuriser.
# From backend/services/feature_engineering.py (FEATURE_ORDER fixed for
# train/serve parity), asserted by tests/test_ml_ranking.py.

MATCHED  = 1.0   # condition satisfied
UNKNOWN  = 0.5   # user did not supply the field — degrade, don't fail
FAILED   = 0.0   # condition known and not satisfied

def encode_condition(user_value, scheme_requirement) -> float:
    """Missing info must not read as a hard failure."""
    if user_value is None or scheme_requirement is None:
        return UNKNOWN
    return MATCHED if satisfies(user_value, scheme_requirement) else FAILED

# 14-dim vector: 13 condition matches + match_ratio
#   age, income, state, occupation, education, student, employment,
#   category, disability, rural, gender, farmer, minority, match_ratio

# Score blending + deterministic ordering (recommender.py)
BLENDED = 0.85 * model_proba + 0.15 * match_ratio
ranked  = sorted(candidates,
                 key=lambda s: (-s.blended,        # score, descending
                                -s.num_matching,   # more matches first
                                -s.match_ratio,    # higher ratio first
                                s.scheme_id))      # stable tie-break

# The same profile always produces the same top-5.`,
    },
    engineeringDecisions: [
      {
        decision:
          "Rules eliminate, ML ranks — a deliberate split rather than one model doing both",
        alternatives:
          "A single ML model scoring every scheme, or a pure rule engine with no ranking",
        rationale:
          "Rules give a hard, auditable yes/no but cannot order their output; ML orders well but cannot be trusted to refuse. Splitting the job means ineligible schemes are dropped before scoring and users only ever see schemes they plausibly qualify for.",
        tradeoff:
          "Adding a scheme means writing rule code, not just adding a row of data.",
      },
      {
        decision:
          "Three-valued feature encoding (1.0 matched / 0.5 unknown / 0.0 failed)",
        alternatives: "Boolean features treating blank as false",
        rationale:
          "Real users leave fields empty. Encoding unknown as 0.5 lets the model rank on what it does know instead of punishing the user for a blank field — and the behaviour is pinned by an actual test.",
        tradeoff:
          "0.5 is a heuristic prior, not a calibrated probability; it assumes unknown is halfway between.",
      },
      {
        decision:
          "0.85/0.15 score blending with a four-key deterministic tie-break",
        alternatives: "Raw model probability alone",
        rationale:
          "The model carries most of the weight but match_ratio keeps the ordering sane when probabilities are close, and the explicit scheme_id tie-break stops jitter — the README's stated goal is that ranking stays stable and explainable.",
        tradeoff:
          "The 0.85/0.15 weights are hand-set, not tuned by cross-validation.",
      },
      {
        decision:
          "Logistic Regression chosen for interpretability, with coefficients committed",
        alternatives: "Random Forest, XGBoost, or a neural ranker",
        rationale:
          "Coefficients are roughly feature influence, so the model can be interrogated. They are actually dumped into metrics.json — match_ratio 4.51 and rural_match 1.12 dominate, which is the story you'd want.",
        tradeoff:
          "Cannot capture non-linear feature interactions the way an ensemble could.",
      },
      {
        decision:
          "Precision@K as the primary metric because the labels are synthetic",
        alternatives: "Reporting accuracy/F1 as headline numbers",
        rationale:
          "The README is explicit that synthetic labels flatter classification metrics, so the honest question is 'is the right scheme in the top 5?', measured by precision_at_k(). Training also injects 5% label noise so the model can't just memorise the rules.",
        tradeoff:
          "Precision@K on synthetic relevance is still not evidence of real-world usefulness.",
      },
    ],
    results: {
      disclaimer:
        "All figures are read directly from backend/ml/metrics.json, committed in the repo. The training labels are synthetic — the file says so itself. These numbers describe how the model fit generated data, not how well it serves real applicants; there is no user study, no hosted deployment, and no live government data behind this prototype.",
      metrics: [
        {
          label: "Precision@5 (headline metric)",
          value: "0.80",
          note:
            "0.692 mean Precision@5 per user. Chosen as the primary metric because classification metrics on synthetic labels are misleading.",
        },
        {
          label: "Classification metrics (synthetic labels)",
          value: "acc 0.840 · F1 0.626",
          note:
            "precision 0.527, recall 0.769 on a 3,840-pair test split (15,360 train). Confusion matrix [[2711, 461], [154, 514]] committed alongside.",
        },
        {
          label: "Training scale",
          value: "15,360 train / 3,840 test pairs",
          note:
            "~600 generated profiles × 32 schemes, with 5% label noise injected so the model cannot memorise the rule engine.",
        },
        {
          label: "Scheme dataset",
          value: "32 curated sample schemes",
          note:
            "backend/data/schemes.csv. A sample set, not a real government catalogue.",
        },
        {
          label: "Model transparency",
          value: "Coefficients committed to metrics.json",
          note:
            "match_ratio 4.51, rural_match 1.12, state_match 0.82 — the ranking's drivers are inspectable rather than opaque.",
        },
        {
          label: "Test suite",
          value: "3 pytest modules",
          note:
            "test_api.py, test_eligibility.py, test_ml_ranking.py — covering API contracts, rule correctness, and ML ranking behaviour.",
        },
      ],
    },
    limitations: [
      "Training labels are synthetic — the repo and metrics.json both admit this. Real relevance needs expert-labelled or user-feedback data.",
      "32 sample schemes only; the real catalogue runs to hundreds with far more complex and overlapping rules.",
      "No authentication, no persistence (no database layer — scheme data is a CSV file), and no integration with any live government API.",
      "CORS is configured as allow_origins=['*'] with a code comment saying to restrict it in production.",
      "Eligibility rules are hand-encoded per scheme and need manual updates when criteria change.",
      "No hosted demo; metrics are self-reported from a local training run.",
    ],
    futureWork: [
      "Not yet done: a real, verified scheme database rather than the 32-row sample CSV.",
      "Not yet done: expert-labelled ranking data to replace the synthetic labels.",
      "Not yet done: comparing learning-to-rank / Random Forest against the current Logistic Regression.",
      "Not yet done: a user feedback loop to improve ranking over time.",
      "Not yet done: multilingual UI, document OCR, and government API integration.",
      "Not yet done: SQLite persistence for user profiles (the README lists this; none of it exists today).",
    ],
  },
];

export const projectMap: Record<string, ProjectItem> = projects.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<string, ProjectItem>
);
