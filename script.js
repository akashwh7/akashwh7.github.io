/* ==========================================================================
   Centralized Portfolio Data — Edit this single block to personalize
   ========================================================================== */

const PORTFOLIO_DATA = {
  profile: {
    name: "Akash Mehta",
    monogram: "am.",
    eyebrow: "AI Engineer · DevOps & Platform",
    location: "Bengaluru, IN · UTC+5:30",
    availability: "Open to senior & advisory roles",
    email: "avm@gmail.com",
    github: "https://github.com/akashwh7",
    linkedin: "https://linkedin.com/in/akashwh7",
    x: "https://x.com/akashmehta",
    metrics: [
      { value: "99.98%", label: "Production inference & API uptime across 3 regions" },
      { value: "4.2×", label: "Throughput gain from vLLM tuning & prefix caching" },
      { value: "54%", label: "GPU & cloud spend saved via Karpenter spot pools" }
    ]
  },

  projects: [
    {
      id: "scriptify",
      category: "devops",
      categoryLabel: "DevOps & Platform",
      year: "2026",
      title: "Scriptify — Developer Self-Service Portal",
      summary:
        "Internal developer platform to deploy starter applications end-to-end — automating backend infrastructure, CI/CD pipelines, AWS IRSA roles, secrets, Helm charts, PostgreSQL databases and users, and LiteLLM key management.",
      impact: "Starter apps · Postgres · LiteLLM keys",
      image: "assets/scriptify.jpg",
      imageAlt: "Minimalist modular anodized aluminum switches representing a developer self-service portal",
      role: "Designer & Lead Engineer",
      stack: ["Kubernetes", "Helm", "AWS IRSA", "CI/CD Pipelines", "Secrets Management", "PostgreSQL", "LiteLLM"],
      metrics: [
        { value: "1 Portal", label: "Unified self-service UI for apps, databases & AI keys" },
        { value: "End-to-End", label: "Infra, pipelines, IRSA roles, secrets & Helm charts" },
        { value: "DB + LLM", label: "Automated PostgreSQL provisioning & LiteLLM key lifecycle" }
      ],
      problem:
        "Spinning up a new service previously required manual tickets across cloud, Kubernetes, database, and AI platform teams to wire backend infrastructure, IAM/IRSA permissions, secrets, Helm templates, PostgreSQL accounts, and LiteLLM access keys.",
      architecture: ["Dev Portal", "Workflow API", "Infra & Helm", "IRSA / Secrets", "Postgres DB", "LiteLLM Keys"],
      approach: [
        "Built a golden-path starter app deployment flow that provisions backend infrastructure, CI/CD pipelines, least-privilege AWS IRSA roles, secret bindings, and parameterized Helm charts in one workflow.",
        "Automated PostgreSQL database and scoped user provisioning with generated credentials wired cleanly into application secret stores.",
        "Integrated self-service LiteLLM virtual key management so teams can issue, rotate, and govern LLM API keys without sharing raw provider credentials."
      ],
      snippetTitle: "scriptify-service.yaml",
      snippet: `service:
  name: orders-api
  template: starter-backend
  pipeline: { enabled: true, deploy: helm }
  aws:
    irsa_role: enabled
    secrets: ["app-config", "db-credentials", "litellm-key"]
database:
  engine: postgresql
  provision_users: ["orders_app", "orders_readonly"]
ai:
  litellm_key: { enabled: true, team: "platform-apps" }`
    },
    {
      id: "multi-agent-rag",
      category: "ai",
      categoryLabel: "AI & ML",
      year: "2026",
      title: "Multi-Agent Enterprise RAG Platform",
      summary:
        "Hybrid dense + BM25 retrieval platform with tool-calling agents, citation verification, and automated regression evals serving 1.4M monthly queries.",
      impact: "380ms p95 · 94% citation accuracy",
      image: "assets/ai-system.jpg",
      imageAlt: "Layered frosted glass prism sculpture representing vector retrieval pathways",
      role: "Lead AI Engineer",
      stack: ["Python", "LangGraph", "Qdrant", "vLLM", "FastAPI", "OpenTelemetry"],
      metrics: [
        { value: "380ms", label: "p95 retrieval + rerank latency" },
        { value: "94%", label: "Grounded citation precision" },
        { value: "1.4M", label: "Monthly production queries" }
      ],
      problem:
        "Internal support and legal teams relied on a brittle single-prompt chatbot that hallucinated policy clauses and stalled under concurrent PDF ingestion.",
      architecture: ["API Gateway", "Router Agent", "Hybrid Qdrant", "Cross-Encoder", "vLLM Serving", "Eval Trace"],
      approach: [
        "Built an asynchronous ingestion pipeline chunking technical PDFs with layout-aware parsing and incremental content-hash deduplication.",
        "Combined Qdrant dense embeddings with sparse BM25 vectors and a distilled cross-encoder reranker to raise recall@5 from 68% to 93%.",
        "Added deterministic golden-set evaluation in GitHub Actions to block prompt or index changes that regress faithfulness."
      ],
      snippetTitle: "eval_gate.py",
      snippet: `def enforce_rag_gate(report: EvalReport) -> None:
    thresholds = {
        "faithfulness": 0.92,
        "recall_at_5": 0.90,
        "p95_latency_ms": 450,
    }
    for metric, limit in thresholds.items():
        actual = getattr(report, metric)
        failed = actual > limit if "latency" in metric else actual < limit
        if failed:
            raise SystemExit(f"Gate failed: {metric}={actual} (limit={limit})")`
    },
    {
      id: "gpu-kubernetes-platform",
      category: "devops",
      categoryLabel: "DevOps & Platform",
      year: "2026",
      title: "Self-Healing GPU Kubernetes Cluster",
      summary:
        "Multi-AZ EKS GPU platform powered by Karpenter, NVIDIA MIG slicing, and automated node-drain recovery to run mixed training and inference workloads.",
      impact: "54% lower GPU bill · 99.98% SLA",
      image: "assets/gpu-cluster.jpg",
      imageAlt: "Matte black data center blades and fiber-optic cables with muted teal status lights",
      role: "Staff DevOps & Platform Engineer",
      stack: ["Kubernetes", "EKS", "Karpenter", "Terraform", "DCGM", "Prometheus"],
      metrics: [
        { value: "54%", label: "Monthly GPU compute cost reduction" },
        { value: "99.98%", label: "Inference availability across 3 AZs" },
        { value: "42s", label: "Median cold GPU node join time" }
      ],
      problem:
        "Static on-demand A100 node groups sat at 29% utilization overnight while daytime traffic spikes triggered queue timeouts and manual ops intervention.",
      architecture: ["Ingress ALB", "Karpenter Pool", "MIG A100s", "Spot Fallback", "DCGM Exporter", "Alertmanager"],
      approach: [
        "Designed tiered Karpenter NodePools pairing reserved capacity for baseline traffic with diversified L4/A10G spot instances for bursts.",
        "Pre-baked containerd images with model weights mirrored on NVMe EBS snapshots, cutting pod startup from 6 minutes to 42 seconds.",
        "Automated XID GPU hardware fault detection using DCGM exporter webhooks to cordon, drain, and replace degraded hosts without dropping requests."
      ],
      snippetTitle: "karpenter-gpu-pool.yaml",
      snippet: `apiVersion: karpenter.sh/v1
kind: NodePool
metadata:
  name: inference-gpu-burst
spec:
  template:
    spec:
      requirements:
        - key: karpenter.sh/capacity-type
          operator: In
          values: ["spot", "on-demand"]
        - key: node.kubernetes.io/instance-type
          operator: In
          values: ["g6.2xlarge", "g5.2xlarge", "g5.4xlarge"]
  disruption:
    consolidationPolicy: WhenEmptyOrUnderutilized
    consolidateAfter: 90s`
    },
    {
      id: "zero-downtime-model-serving",
      category: "mlops",
      categoryLabel: "MLOps",
      year: "2025",
      title: "Zero-Downtime Model Serving Pipeline",
      summary:
        "Progressive canary delivery for fine-tuned LLMs and vision models using Argo Rollouts, shadow traffic mirroring, and automated TTFT rollback gates.",
      impact: "4.2× throughput · 0 failed cutovers",
      image: "assets/mlops-pipeline.jpg",
      imageAlt: "Precision milled graphite blocks and sage glass plates arranged in linear flow",
      role: "MLOps Engineer",
      stack: ["Argo Rollouts", "vLLM", "Triton", "Envoy", "MLflow", "Grafana"],
      metrics: [
        { value: "4.2×", label: "Tokens/sec per GPU dollar" },
        { value: "0", label: "Customer-facing model regressions" },
        { value: "12 min", label: "Commit-to-canary promotion time" }
      ],
      problem:
        "Replacing production weights previously required manual blue/green DNS flips with no live latency or output-drift telemetry until users reported issues.",
      architecture: ["MLflow Registry", "Cosign Sign", "Argo Rollouts", "Shadow Traffic", "vLLM Pods", "Prometheus Gate"],
      approach: [
        "Packaged versioned model artifacts with Cosign signatures and deployed them declaratively through GitOps pull requests.",
        "Configured Envoy to mirror 5% of production prompts to candidate models before shifting real user traffic across 10% -> 50% -> 100% steps.",
        "Tied Argo Rollouts AnalysisTemplates directly to Time-To-First-Token (TTFT), error rate, and JSON schema validity."
      ],
      snippetTitle: "rollout-analysis.yaml",
      snippet: `apiVersion: argoproj.io/v1alpha1
kind: AnalysisTemplate
metadata:
  name: llm-ttft-gate
spec:
  metrics:
    - name: ttft-p95-ms
      interval: 60s
      successCondition: result[0] < 320
      failureLimit: 2
      provider:
        prometheus:
          address: http://prometheus.monitoring:9090
          query: |
            histogram_quantile(0.95, sum(rate(vllm:time_to_first_token_seconds_bucket[2m])) by (le)) * 1000`
    },
    {
      id: "gitops-multi-region",
      category: "devops",
      categoryLabel: "DevOps & Platform",
      year: "2025",
      title: "GitOps Multi-Region Cloud Foundation",
      summary:
        "Reusable Terraform module catalog and ArgoCD fleet spanning AWS us-east-1, eu-central-1, and ap-south-1 with OPA policy enforcement.",
      impact: "14× faster env setup · 0 drift",
      image: "assets/gpu-cluster.jpg",
      imageAlt: "Clean geometric fiber cabling on dark server racks",
      role: "Senior DevOps Engineer",
      stack: ["Terraform", "ArgoCD", "AWS", "OPA Gatekeeper", "GitHub Actions", "Vault"],
      metrics: [
        { value: "14×", label: "Faster ephemeral staging spin-up" },
        { value: "3", label: "Active-active AWS regions" },
        { value: "100%", label: "Signed & policy-checked PRs" }
      ],
      problem:
        "Environment drift across manually configured VPCs and IAM policies created multi-day outages and slowed SOC 2 compliance audits.",
      architecture: ["GitHub PR", "Terraform Plan", "OPA Policies", "ArgoCD Sync", "Vault Secrets", "3 AWS Regions"],
      approach: [
        "Standardized networking, EKS, RDS, and KMS encryption into versioned Terraform modules validated on every PR via Atlantis.",
        "Eliminated static credentials across CI/CD using GitHub OIDC federation and HashiCorp Vault dynamic secrets.",
        "Enforced egress, resource limits, and image-signing policies at admission time with OPA Gatekeeper."
      ],
      snippetTitle: "main.tf",
      snippet: `module "platform_region" {
  for_each = toset(["us-east-1", "eu-central-1", "ap-south-1"])
  source   = "git::https://github.com/org/tf-modules//region?ref=v3.4.0"

  region               = each.key
  cluster_version      = "1.31"
  enable_kms_envelope  = true
  enable_vpc_flow_logs = true
}`
    },
    {
      id: "llm-observability-finops",
      category: "mlops",
      categoryLabel: "MLOps",
      year: "2024",
      title: "LLM Observability & Token FinOps Gateway",
      summary:
        "Centralized AI gateway adding semantic caching, per-tenant token budgets, automatic model fallback, and OpenTelemetry span tracing.",
      impact: "41% lower token spend · <18ms overhead",
      image: "assets/mlops-pipeline.jpg",
      imageAlt: "Overhead sequence of milled aluminum and sage glass optical plates",
      role: "AI Platform Engineer",
      stack: ["Go", "Redis Vector", "OpenTelemetry", "Grafana Tempo", "LiteLLM", "Kubernetes"],
      metrics: [
        { value: "41%", label: "Reduction in monthly LLM API spend" },
        { value: "18ms", label: "Median proxy routing overhead" },
        { value: "28%", label: "Semantic cache hit ratio" }
      ],
      problem:
        "Six product squads called frontier LLM APIs directly with hardcoded keys, no cost attribution, and cascading downtime during provider rate limits.",
      architecture: ["Product Apps", "Go AI Gateway", "Semantic Cache", "Budget Guard", "Multi-Provider", "OTel Tempo"],
      approach: [
        "Built a lightweight proxy exposing an OpenAI-compatible interface with per-team virtual keys, rate limits, and cost tags.",
        "Added Redis vector semantic caching for repetitive summarization and FAQ prompts, shaving 28% off upstream calls.",
        "Routed requests across primary/fallback providers using circuit breakers and emitted full prompt-to-tool OpenTelemetry traces."
      ],
      snippetTitle: "routing-policy.yaml",
      snippet: `routes:
  - model_group: fast-extract
    strategy: latency-based
    semantic_cache: { enabled: true, threshold: 0.94 }
    targets:
      - provider: vllm-internal-l4
        weight: 80
      - provider: fallback-hosted-api
        weight: 20`
    },
    {
      id: "document-extraction-engine",
      category: "ai",
      categoryLabel: "AI & ML",
      year: "2024",
      title: "Fine-Tuned Document Extraction Engine",
      summary:
        "LoRA fine-tuned 8B model extracting validated JSON schemas from invoices, bills of lading, and lab reports at 12× lower cost than frontier APIs.",
      impact: "97.6% field F1 · 12× lower cost",
      image: "assets/ai-system.jpg",
      imageAlt: "Abstract architectural glass prism representing structured extraction",
      role: "AI Engineer",
      stack: ["PyTorch", "PEFT / LoRA", "Ray", "Pydantic", "PostgreSQL", "Docker"],
      metrics: [
        { value: "97.6%", label: "Schema-validated field F1 score" },
        { value: "12×", label: "Cost savings vs. frontier vision API" },
        { value: "65k", label: "Documents processed daily" }
      ],
      problem:
        "Logistics customers uploaded heterogeneous scanned PDFs where regex templates broke daily and frontier multimodal APIs blew past unit-economics targets.",
      architecture: ["S3 Upload", "OCR Worker", "LoRA 8B Model", "JSON Grammar", "Review Queue", "Postgres"],
      approach: [
        "Curated 4,500 de-identified documents with dual-reviewer annotations and trained a domain-specific LoRA adapter on Ray.",
        "Applied grammar-constrained decoding to guarantee 100% valid Pydantic schemas without retry loops.",
        "Routed low-confidence fields (<0.82) to a lightweight human-in-the-loop queue feeding weekly fine-tuning datasets."
      ],
      snippetTitle: "constrained_decode.py",
      snippet: `response = client.chat.completions.create(
    model="doc-extract-8b-lora-v4",
    temperature=0.0,
    messages=[{"role": "user", "content": ocr_markdown}],
    extra_body={"guided_json": InvoiceSchema.model_json_schema()},
)`
    }
  ],

  pipeline: [
    {
      id: "ingest",
      num: "01",
      title: "Ingest & Embed",
      subtitle: "Versioned data pipelines",
      slo: "Freshness < 5 min",
      desc: "Documents and event streams are parsed asynchronously, deduplicated by content hash, chunked with structural metadata, and indexed into hybrid vector + keyword storage.",
      tools: ["Python", "Ray", "Kafka", "Qdrant", "dbt", "S3"],
      filename: "pipeline_ingest.py",
      code: `def index_document(doc: RawDoc) -> IndexResult:
    digest = sha256(doc.bytes)
    if store.has_version(doc.id, digest):
        return IndexResult(status="skipped")
    chunks = layout_chunker(doc, max_tokens=512, overlap=64)
    vectors = embedder.encode_batch([c.text for c in chunks])
    return store.upsert_atomic(doc.id, digest, chunks, vectors)`
    },
    {
      id: "eval",
      num: "02",
      title: "Train & Eval",
      subtitle: "Automated quality gates",
      slo: "Faithfulness ≥ 0.92",
      desc: "Every prompt tweak, LoRA adapter, or retrieval change runs against a curated golden evaluation dataset in CI — measuring accuracy, groundedness, latency, and token cost before merge.",
      tools: ["PyTorch", "PEFT / LoRA", "MLflow", "Ragas", "GitHub Actions"],
      filename: "eval.yml",
      code: `jobs:
  eval-suite:
    runs-on: self-hosted-gpu
    steps:
      - uses: actions/checkout@v4
      - name: Run golden RAG evaluation
        run: python -m evals.runner --suite core-v3 --fail-under 0.92
      - name: Upload scorecard
        run: mlflow log-artifact artifacts/scorecard.json`
    },
    {
      id: "build",
      num: "03",
      title: "Build & Scan",
      subtitle: "Reproducible supply chain",
      slo: "0 critical CVEs",
      desc: "Minimal distroless containers and model artifact manifests are built with pinned layers, SBOM generation, Trivy vulnerability checks, and keyless Cosign signing.",
      tools: ["Docker Buildx", "Trivy", "Syft SBOM", "Cosign", "OPA"],
      filename: "Dockerfile",
      code: `FROM vllm/vllm-openai:v0.7.3@sha256:9c4a...
WORKDIR /app
COPY --chown=65532:65532 requirements.lock ./
RUN pip install --no-cache-dir -r requirements.lock
USER 65532
ENTRYPOINT ["python3", "-m", "vllm.entrypoints.openai.api_server"]`
    },
    {
      id: "deploy",
      num: "04",
      title: "Canary Deploy",
      subtitle: "GitOps progressive rollout",
      slo: "0 dropped requests",
      desc: "ArgoCD syncs signed manifests into Kubernetes while Argo Rollouts shifts traffic incrementally (5% → 25% → 100%) using live TTFT, schema validity, and error-budget checks.",
      tools: ["ArgoCD", "Argo Rollouts", "Terraform", "Karpenter", "Envoy"],
      filename: "rollout-steps.yaml",
      code: `strategy:
  canary:
    steps:
      - setWeight: 5
      - pause: { duration: 3m }
      - analysis: { templates: [{ templateName: llm-ttft-gate }] }
      - setWeight: 25
      - pause: { duration: 5m }
      - setWeight: 100`
    },
    {
      id: "observe",
      num: "05",
      title: "Observe & Scale",
      subtitle: "SLO & GPU cost control",
      slo: "99.98% uptime",
      desc: "OpenTelemetry traces unify prompt calls, retrieval spans, and tool latency. DCGM GPU utilization drives Karpenter spot autoscaling and automated fault replacement.",
      tools: ["OpenTelemetry", "Prometheus", "Grafana Tempo", "DCGM", "Alertmanager"],
      filename: "alert-rules.yaml",
      code: `- alert: LLMTimeToFirstTokenHigh
  expr: |
    histogram_quantile(0.95,
      sum(rate(vllm:time_to_first_token_seconds_bucket[5m])) by (le)
    ) > 0.40
  for: 5m
  labels: { severity: warning, team: ai-platform }`
    }
  ],

  capabilities: [
    {
      title: "AI Engineering",
      subtitle: "Reliable, grounded, cost-aware intelligent systems",
      items: [
        {
          name: "LLM Systems & Agentic Workflows",
          desc: "Production multi-agent orchestration with tool validation, deterministic state graphs, structured JSON outputs, and human-in-the-loop escalation."
        },
        {
          name: "Hybrid RAG & Retrieval",
          desc: "End-to-end ingestion, semantic chunking, dense/BM25 hybrid search, cross-encoder reranking, and citation-backed grounding."
        },
        {
          name: "Fine-Tuning & Evaluation",
          desc: "LoRA/QLoRA adaptation for domain tasks paired with CI-enforced golden eval suites tracking faithfulness, recall, and regression drift."
        },
        {
          name: "Inference Optimization",
          desc: "Quantization (FP8/AWQ), prefix caching, continuous batching with vLLM and Triton, and latency-cost routing across open and hosted models."
        }
      ]
    },
    {
      title: "DevOps & Platform",
      subtitle: "Resilient infrastructure that teams love shipping on",
      items: [
        {
          name: "Kubernetes & GPU Orchestration",
          desc: "Multi-AZ EKS/GKE architecture, Karpenter autoscaling, NVIDIA MIG slicing, pod disruption safety, and automated hardware fault recovery."
        },
        {
          name: "Infrastructure as Code & GitOps",
          desc: "Composable Terraform modules, ArgoCD fleet management, progressive Argo Rollouts, ephemeral PR environments, and drift elimination."
        },
        {
          name: "Observability & SRE",
          desc: "Unified metrics, logs, and OpenTelemetry traces across microservices and LLM calls, SLO burn-rate alerting, and blameless incident automation."
        },
        {
          name: "Security & Cloud FinOps",
          desc: "OIDC keyless CI/CD, HashiCorp Vault dynamic secrets, OPA Gatekeeper policies, Cosign supply-chain signing, and active spot/rightsizing governance."
        }
      ]
    }
  ],

  stack: [
    { label: "AI & ML", items: "Python · PyTorch · LangGraph · vLLM · Triton · PEFT / LoRA · Qdrant · pgvector" },
    { label: "Infrastructure", items: "Kubernetes · EKS · Terraform · Karpenter · Docker · AWS · GCP · Linux" },
    { label: "Delivery & MLOps", items: "ArgoCD · Argo Rollouts · GitHub Actions · MLflow · Ray · Envoy · Helm" },
    { label: "Observability & Sec", items: "OpenTelemetry · Prometheus · Grafana · DCGM · Vault · OPA · Cosign" }
  ],

  experience: [
    {
      period: "2021 — Present",
      location: "Bengaluru, IN",
      role: "Senior Consultant",
      company: "Deloitte",
      summary: "Leading AI engineering, MLOps, and cloud DevOps delivery across enterprise client engagements — designing production LLM workflows and resilient multi-region Kubernetes platforms.",
      bullets: [
        "Designed and built Scriptify, a developer self-service portal automating starter app deployment (backend infrastructure, CI/CD pipelines, AWS IRSA roles, secrets, and Helm charts), PostgreSQL database/user provisioning, and LiteLLM key management.",
        "Architected hybrid RAG and multi-agent LLM platforms handling 1.4M monthly queries at 380ms p95 latency and 94% citation precision.",
        "Migrated GPU workloads to Karpenter-managed EKS pools with NVMe snapshot pre-warming, cutting monthly compute spend by 54%.",
        "Standardized reusable Terraform modules across three AWS regions with Vault dynamic secrets and OPA Gatekeeper policy enforcement.",
        "Rolled out GitOps canary deployments via Argo Rollouts tied to live TTFT and faithfulness gates, eliminating failed model cutovers."
      ]
    }
  ],

  writing: [
    {
      id: "prefix-caching",
      date: "Oct 2026",
      readTime: "6 min read",
      title: "Cutting vLLM tail latency by 62% with prefix caching",
      excerpt: "Notes from tuning KV-cache hit rates, system prompt alignment, and chunked prefill on shared L4 nodes.",
      body: [
        "Most production RAG services repeat the exact same system prompt and few-shot instructions on every request. Without prefix caching, GPUs burn prefill compute recomputing identical KV blocks thousands of times an hour.",
        "By normalizing prompt ordering (static policy instructions first, volatile retrieval chunks last) and enabling automatic prefix caching in vLLM alongside chunked prefill, we lifted cache hit rates to 71% and cut p95 Time-To-First-Token from 820ms down to 310ms.",
        "The operational catch: sticky routing helps dramatically. Switching our Envoy ingress to consistent-hash routing keyed on tenant/template ID nearly doubled prefix cache efficiency without adding a single extra GPU."
      ],
      takeaways: [
        "Order prompt templates from most static (system instructions) to most dynamic (user query).",
        "Use consistent hashing on template/tenant IDs before adding horizontal GPU replicas.",
        "Track vllm:gpu_prefix_cache_hit_rate directly next to p95 TTFT in Grafana."
      ]
    },
    {
      id: "spot-gpu-scheduling",
      date: "Aug 2026",
      readTime: "7 min read",
      title: "Spot GPU scheduling without dropped inference requests",
      excerpt: "How we pair Karpenter diversification, NVMe model mirrors, and graceful drain hooks for 99.98% uptime.",
      body: [
        "Teams often avoid spot GPUs for online inference because two-minute interruption notices feel incompatible with tight latency SLOs. The secret isn't hoping interruptions won't happen — it's making node replacement faster than your traffic headroom buffer.",
        "We kept a thin reserved baseline pool covering 40% of average daytime load, then let Karpenter burst across multiple compatible GPU families (g6, g5) with instant fallback to on-demand when spot capacity thins.",
        "Pre-loading quantized weights from local NVMe snapshots instead of pulling 16GB layers over object storage shaved cold-start pod readiness from 6 minutes to 42 seconds."
      ],
      takeaways: [
        "Always diversify across 3+ GPU instance types to reduce simultaneous reclamation risk.",
        "Keep a warm reserved floor and size pod disruption budgets carefully.",
        "Measure full pod readiness time (node join + weight load + first token), not just EC2 boot time."
      ]
    },
    {
      id: "deterministic-llm-evals",
      date: "May 2026",
      readTime: "5 min read",
      title: "Running deterministic LLM evals inside pull requests",
      excerpt: "Why lightweight rubric gates beat manual vibe checks — and how to keep CI runs under 4 minutes.",
      body: [
        "Ship fast with prompts and you quickly discover that fixing one customer's edge case silently breaks three others. Traditional unit tests don't capture semantic regression, while full human QA is too slow for daily PRs.",
        "We split our evaluation harness into two tiers: a fast 120-case smoke suite run on every PR (checking schema validity, retrieval recall@5, and refusal accuracy in under 4 minutes) and a nightly 1,200-case benchmark tracking long-horizon drift.",
        "Pinning temperature to 0, caching judge outputs on unchanged chunks, and storing scorecards in GitHub PR comments made prompt engineering feel as disciplined as regular backend development."
      ],
      takeaways: [
        "Separate fast PR gates (<4 min) from deep nightly benchmark runs.",
        "Evaluate retrieval recall independently from generator faithfulness so failures are debuggable.",
        "Version golden datasets alongside application code with explicit owner sign-off."
      ]
    }
  ]
};

/* ==========================================================================
   Helpers & State
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

async function copyText(text, label = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(label);
  }
}

/* ==========================================================================
   Theme Toggle
   ========================================================================== */

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  updateMetaTheme(theme);

  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateMetaTheme(next);
  });
}

function updateMetaTheme(theme) {
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#111315" : "#f7f5f0");
}

/* ==========================================================================
   Render Sections
   ========================================================================== */

function renderMetrics() {
  const container = $("#hero-metrics");
  container.innerHTML = PORTFOLIO_DATA.profile.metrics
    .map(
      (m) => `
      <div class="metric-item">
        <dt>${escapeHtml(m.value)}</dt>
        <dd>${escapeHtml(m.label)}</dd>
      </div>`
    )
    .join("");
}

function renderProjects(filter = "all") {
  const grid = $("#projects-grid");
  grid.innerHTML = PORTFOLIO_DATA.projects
    .map((p) => {
      const hidden = filter !== "all" && p.category !== filter;
      return `
      <button
        type="button"
        class="project-card${hidden ? " is-hidden" : ""}"
        data-project-id="${escapeHtml(p.id)}"
        id="project-card-${escapeHtml(p.id)}"
      >
        <div class="project-thumb-wrap">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" class="project-thumb" loading="lazy" width="760" height="427" />
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-category">${escapeHtml(p.categoryLabel)}</span>
            <span>${escapeHtml(p.year)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <div class="project-footer">
            <span class="project-impact">${escapeHtml(p.impact)}</span>
            <span class="project-cta">Case study →</span>
          </div>
        </div>
      </button>`;
    })
    .join("");

  $$(".project-card", grid).forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
  });
}

function initFilters() {
  $$("#project-filters .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      $$("#project-filters .filter-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderProjects(filter);
    });
  });
}

let activePipelineId = PORTFOLIO_DATA.pipeline[0].id;

function renderPipeline() {
  const rail = $("#pipeline-stages");
  rail.innerHTML = PORTFOLIO_DATA.pipeline
    .map(
      (s) => `
      <button
        type="button"
        class="pipeline-step${s.id === activePipelineId ? " is-active" : ""}"
        role="tab"
        aria-selected="${s.id === activePipelineId}"
        data-stage-id="${escapeHtml(s.id)}"
        id="pipeline-tab-${escapeHtml(s.id)}"
      >
        <span class="pipeline-index">${escapeHtml(s.num)}</span>
        <span>
          <span class="pipeline-step-title">${escapeHtml(s.title)}</span>
          <span class="pipeline-step-sub">${escapeHtml(s.subtitle)}</span>
        </span>
      </button>`
    )
    .join("");

  $$(".pipeline-step", rail).forEach((btn) => {
    btn.addEventListener("click", () => {
      activePipelineId = btn.dataset.stageId;
      renderPipeline();
    });
  });

  const stage = PORTFOLIO_DATA.pipeline.find((s) => s.id === activePipelineId);
  const detail = $("#pipeline-detail");
  detail.innerHTML = `
    <div class="pipeline-detail-head">
      <div>
        <p class="eyebrow" style="margin-bottom:6px">Stage ${escapeHtml(stage.num)}</p>
        <h3 class="pipeline-detail-title">${escapeHtml(stage.title)}</h3>
      </div>
      <span class="pipeline-slo">SLO · ${escapeHtml(stage.slo)}</span>
    </div>
    <p class="pipeline-detail-desc">${escapeHtml(stage.desc)}</p>
    <div class="pipeline-tools">
      ${stage.tools.map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`).join("")}
    </div>
    <div class="code-block">
      <div class="code-bar">
        <span>${escapeHtml(stage.filename)}</span>
        <button type="button" class="code-copy-btn" data-copy-pipeline="${escapeHtml(stage.id)}">Copy</button>
      </div>
      <pre><code>${escapeHtml(stage.code)}</code></pre>
    </div>`;

  const copyBtn = $("[data-copy-pipeline]", detail);
  copyBtn.addEventListener("click", () => copyText(stage.code, `Copied ${stage.filename}`));
}

function renderCapabilities() {
  $("#capabilities-grid").innerHTML = PORTFOLIO_DATA.capabilities
    .map(
      (col) => `
      <div>
        <div class="capability-col-head">
          <h3 class="capability-col-title">${escapeHtml(col.title)}</h3>
          <p class="capability-col-sub">${escapeHtml(col.subtitle)}</p>
        </div>
        ${col.items
          .map(
            (item) => `
            <div class="capability-item">
              <h4>${escapeHtml(item.name)}</h4>
              <p>${escapeHtml(item.desc)}</p>
            </div>`
          )
          .join("")}
      </div>`
    )
    .join("");

  $("#stack-strip").innerHTML = PORTFOLIO_DATA.stack
    .map(
      (group) => `
      <div>
        <p class="stack-group-label">${escapeHtml(group.label)}</p>
        <p class="stack-group-list">${escapeHtml(group.items)}</p>
      </div>`
    )
    .join("");
}

function renderExperience() {
  $("#experience-list").innerHTML = PORTFOLIO_DATA.experience
    .map(
      (e) => `
      <article class="exp-row reveal">
        <div class="exp-period">
          ${escapeHtml(e.period)}
          <span class="exp-location">${escapeHtml(e.location)}</span>
        </div>
        <div>
          <h3 class="exp-role">${escapeHtml(e.role)} · <span class="exp-company">${escapeHtml(e.company)}</span></h3>
          <p class="exp-summary">${escapeHtml(e.summary)}</p>
          <ul class="exp-bullets">
            ${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </div>
      </article>`
    )
    .join("");
}

function renderWriting() {
  const list = $("#writing-list");
  list.innerHTML = PORTFOLIO_DATA.writing
    .map(
      (w) => `
      <button type="button" class="writing-row" data-article-id="${escapeHtml(w.id)}" id="writing-${escapeHtml(w.id)}">
        <span class="writing-date">${escapeHtml(w.date)}</span>
        <span>
          <span class="writing-title">${escapeHtml(w.title)}</span>
          <span class="writing-excerpt">${escapeHtml(w.excerpt)}</span>
        </span>
        <span class="writing-meta">${escapeHtml(w.readTime)} →</span>
      </button>`
    )
    .join("");

  $$(".writing-row", list).forEach((btn) => {
    btn.addEventListener("click", () => openArticleModal(btn.dataset.articleId));
  });
}

function renderContactLinks() {
  const p = PORTFOLIO_DATA.profile;
  $("#contact-links").innerHTML = `
    <a href="mailto:${escapeHtml(p.email)}" class="contact-link-row" id="contact-email-link">
      <span class="contact-link-label">Email</span>
      <span>${escapeHtml(p.email)}</span>
    </a>
    <a href="${escapeHtml(p.github)}" target="_blank" rel="noreferrer" class="contact-link-row" id="contact-github-link">
      <span class="contact-link-label">GitHub</span>
      <span>github.com/akashwh7 ↗</span>
    </a>
    <a href="${escapeHtml(p.linkedin)}" target="_blank" rel="noreferrer" class="contact-link-row" id="contact-linkedin-link">
      <span class="contact-link-label">LinkedIn</span>
      <span>in/akashwh7 ↗</span>
    </a>
    <a href="${escapeHtml(p.x)}" target="_blank" rel="noreferrer" class="contact-link-row" id="contact-x-link">
      <span class="contact-link-label">X / Twitter</span>
      <span>@akashmehta ↗</span>
    </a>`;
}

/* ==========================================================================
   Modal Architecture Diagram SVG
   ========================================================================== */

function buildArchSvg(steps) {
  const w = 680;
  const h = 92;
  const count = steps.length;
  const gap = 18;
  const boxW = (w - 24 - gap * (count - 1)) / count;
  const nodes = steps
    .map((label, i) => {
      const x = 12 + i * (boxW + gap);
      const arrow =
        i < count - 1
          ? `<line x1="${x + boxW + 2}" y1="${h / 2}" x2="${x + boxW + gap - 4}" y2="${h / 2}" stroke="var(--accent)" stroke-width="1.5" />
             <polyline points="${x + boxW + gap - 8},${h / 2 - 4} ${x + boxW + gap - 3},${h / 2} ${x + boxW + gap - 8},${h / 2 + 4}" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />`
          : "";
      return `
        <rect x="${x}" y="22" width="${boxW}" height="48" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1" />
        <text x="${x + boxW / 2}" y="50" text-anchor="middle" fill="var(--text)" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="500">${escapeHtml(label)}</text>
        ${arrow}`;
    })
    .join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Architecture flow: ${escapeHtml(steps.join(" to "))}">${nodes}</svg>`;
}

/* ==========================================================================
   Modal Controllers
   ========================================================================== */

const backdrop = $("#modal-backdrop");
let lastFocused = null;

function openModal(metaText, htmlContent) {
  lastFocused = document.activeElement;
  $("#modal-meta").textContent = metaText;
  $("#modal-body").innerHTML = htmlContent;
  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("is-open"));
  document.body.style.overflow = "hidden";
  $("#modal-close").focus();
}

function closeModal() {
  backdrop.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => {
    backdrop.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }, 180);
}

function openProjectModal(id) {
  const p = PORTFOLIO_DATA.projects.find((item) => item.id === id);
  if (!p) return;

  openModal(
    `${p.categoryLabel} · ${p.year} · ${p.role}`,
    `
    <h2 class="modal-title" id="modal-title">${escapeHtml(p.title)}</h2>
    <p class="modal-lead">${escapeHtml(p.summary)}</p>

    <div class="modal-metrics">
      ${p.metrics
        .map(
          (m) => `
          <div>
            <div class="modal-metric-val">${escapeHtml(m.value)}</div>
            <div class="modal-metric-label">${escapeHtml(m.label)}</div>
          </div>`
        )
        .join("")}
    </div>

    <div class="modal-section">
      <h3>Problem</h3>
      <p>${escapeHtml(p.problem)}</p>
    </div>

    <div class="modal-section">
      <h3>Architecture Flow</h3>
      <div class="arch-diagram">${buildArchSvg(p.architecture)}</div>
    </div>

    <div class="modal-section">
      <h3>Implementation</h3>
      <ul>
        ${p.approach.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h3>Stack</h3>
      <div class="pipeline-tools" style="margin-top:8px">
        ${p.stack.map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    </div>

    <div class="modal-section">
      <h3>Reference Config</h3>
      <div class="code-block" style="margin-top:8px">
        <div class="code-bar">
          <span>${escapeHtml(p.snippetTitle)}</span>
          <button type="button" class="code-copy-btn" id="modal-snippet-copy">Copy</button>
        </div>
        <pre><code>${escapeHtml(p.snippet)}</code></pre>
      </div>
    </div>`
  );

  $("#modal-snippet-copy").addEventListener("click", () =>
    copyText(p.snippet, `Copied ${p.snippetTitle}`)
  );
}

function openArticleModal(id) {
  const w = PORTFOLIO_DATA.writing.find((item) => item.id === id);
  if (!w) return;

  openModal(
    `Engineering Note · ${w.date} · ${w.readTime}`,
    `
    <h2 class="modal-title" id="modal-title">${escapeHtml(w.title)}</h2>
    <p class="modal-lead">${escapeHtml(w.excerpt)}</p>
    <div class="modal-section">
      ${w.body.map((para) => `<p style="margin-bottom:14px">${escapeHtml(para)}</p>`).join("")}
    </div>
    <div class="modal-section">
      <h3>Key Takeaways</h3>
      <ul>
        ${w.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
      </ul>
    </div>`
  );
}

function openResumeModal() {
  const p = PORTFOLIO_DATA.profile;
  openModal(
    "Curriculum Vitae · Print Ready",
    `
    <div class="resume-header">
      <div>
        <h2 class="modal-title" id="modal-title">${escapeHtml(p.name)}</h2>
        <p style="color:var(--accent);font-weight:500;margin-top:4px">${escapeHtml(p.eyebrow)}</p>
        <p style="font-family:var(--font-mono);font-size:12px;color:var(--text-subtle);margin-top:6px">
          ${escapeHtml(p.email)} · ${escapeHtml(p.location)}
        </p>
      </div>
      <button type="button" class="btn btn-sm btn-primary no-print" id="print-resume-btn">Print / Save PDF</button>
    </div>

    <div class="resume-block">
      <h4>Experience</h4>
      ${PORTFOLIO_DATA.experience
        .map(
          (e) => `
          <div style="margin-bottom:18px">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
              <strong>${escapeHtml(e.role)} — ${escapeHtml(e.company)}</strong>
              <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-subtle)">${escapeHtml(e.period)}</span>
            </div>
            <ul style="margin-top:6px;padding-left:18px;font-size:13.5px;color:var(--text-muted);line-height:1.55">
              ${e.bullets.map((b) => `<li style="margin-top:4px">${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>`
        )
        .join("")}
    </div>

    <div class="resume-block">
      <h4>Core Technical Stack</h4>
      ${PORTFOLIO_DATA.stack
        .map(
          (g) => `
          <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:6px">
            <strong style="color:var(--text)">${escapeHtml(g.label)}:</strong> ${escapeHtml(g.items)}
          </p>`
        )
        .join("")}
    </div>`
  );

  $("#print-resume-btn").addEventListener("click", () => window.print());
}

/* ==========================================================================
   Navigation, Scroll, Form, Init
   ========================================================================== */

function initInteractions() {
  // Header scroll border
  const header = $("#site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  const menuBtn = $("#mobile-menu-toggle");
  const mobileNav = $("#mobile-nav");
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileNav.hidden;
    mobileNav.hidden = !isOpen;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  $$(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Hero copy email
  $("#hero-copy-email").addEventListener("click", () =>
    copyText(PORTFOLIO_DATA.profile.email, `Copied ${PORTFOLIO_DATA.profile.email}`)
  );

  // Resume trigger
  $("#open-resume-btn").addEventListener("click", openResumeModal);

  // Modal close handlers
  $("#modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeModal();
  });

  // Contact form
  const form = $("#contact-form");
  const status = $("#form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#contact-name").value.trim();
    const email = $("#contact-email").value.trim();
    const message = $("#contact-message").value.trim();

    if (!name || !email || !email.includes("@") || message.length < 10) {
      status.textContent = "Please enter your name, a valid email, and a short message.";
      status.classList.add("is-error");
      return;
    }

    status.classList.remove("is-error");
    status.textContent = `Thanks, ${name} — message draft ready (wire a form endpoint to send live).`;
    showToast("Message validated — ready to connect backend");
    form.reset();
  });

  // Scroll reveal observer
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderMetrics();
  renderProjects("all");
  initFilters();
  renderPipeline();
  renderCapabilities();
  renderExperience();
  renderWriting();
  renderContactLinks();
  initInteractions();
});
