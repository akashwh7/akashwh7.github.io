/* ==========================================================================
   Centralized Portfolio Data — Sourced from Akash Mehta's Resume & Projects
   ========================================================================== */

const PORTFOLIO_DATA = {
  profile: {
    name: "Akash Mehta",
    monogram: "am.",
    eyebrow: "Senior Consultant · DevOps & MLOps",
    location: "Pune, Maharashtra, India · UTC+5:30",
    availability: "Senior Consultant at Deloitte",
    email: "akash.mehta@hotmail.com",
    github: "https://github.com/akashwh7",
    linkedin: "https://linkedin.com/in/akashwh7",
    summary:
      "DevOps and MLOps professional with 6+ years of experience designing, automating, deploying, and operating cloud-native platforms across AWS, Google Cloud, and on-premises environments. Experienced in Kubernetes architecture, infrastructure as code, CI/CD, ML workflow orchestration, GenAI/ML service deployment, and cloud cost optimization.",
    metrics: [
      { value: "90%", label: "Reported cost savings migrating GKE to Google Cloud Run (+40% performance)" },
      { value: "2,800+", label: "Retail stores supported by air-gapped multi-master RKE2 Kubernetes" },
      { value: "6+ yrs", label: "DevOps, MLOps & GenAI platform delivery · 7 Deloitte awards" }
    ]
  },

  projects: [
    {
      id: "scriptify",
      category: "devops",
      categoryLabel: "DevOps & Cloud",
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
      id: "gke-to-cloud-run",
      category: "devops",
      categoryLabel: "DevOps & Cloud",
      year: "2022",
      title: "GKE to Google Cloud Run Migration",
      summary:
        "Led the migration of a Google Kubernetes Engine (GKE)-based architecture to serverless Google Cloud Run — cutting cluster overhead and earning a Deloitte Applause Award.",
      impact: "90% cost savings · +40% performance",
      image: "assets/gpu-cluster.jpg",
      imageAlt: "Matte black server infrastructure and clean fiber-optic cabling",
      role: "Senior Consultant · Deloitte",
      stack: ["Google Cloud Run", "GKE", "Docker", "Terraform", "CI/CD", "Anthos Service Mesh"],
      metrics: [
        { value: "90%", label: "Reported infrastructure cost savings" },
        { value: "+40%", label: "Reported application performance improvement" },
        { value: "Awarded", label: "Deloitte Applause Award · Aug 2022" }
      ],
      problem:
        "Maintaining always-on GKE clusters for spiky stateless services introduced unnecessary node management overhead, idle compute costs, and slower operational scaling.",
      architecture: ["GKE Workloads", "Container Audit", "IaC Modules", "CI/CD Deploy", "Cloud Run", "Observability"],
      approach: [
        "Assessed existing GKE services, sidecar dependencies, and traffic patterns to isolate workloads suited for serverless container execution.",
        "Re-architected deployment pipelines and Terraform infrastructure definitions to roll out services seamlessly onto Google Cloud Run.",
        "Validated performance and billing impact post-migration, delivering reported 90% cost savings and a 40% performance gain."
      ],
      snippetTitle: "cloud-run.tf",
      snippet: `resource "google_cloud_run_v2_service" "app" {
  name     = "workload-service"
  location = var.region

  template {
    scaling {
      min_instance_count = 0
      max_instance_count = 20
    }
    containers {
      image = var.container_image
    }
  }
}`
    },
    {
      id: "airgapped-rke2",
      category: "devops",
      categoryLabel: "DevOps & Cloud",
      year: "2024",
      title: "Air-Gapped Multi-Master RKE2 Cluster",
      summary:
        "Designed and configured a highly available, multi-master RKE2 Kubernetes cluster inside an air-gapped on-premises VMware vSphere environment supporting 2,800+ retail stores.",
      impact: "2,800+ stores · HA air-gapped K8s",
      image: "assets/gpu-cluster.jpg",
      imageAlt: "Clean geometric fiber cabling on dark enterprise server racks",
      role: "Senior Consultant · Deloitte (Kroger)",
      stack: ["RKE2", "Kubernetes", "VMware vSphere", "Linux", "Helm", "Private Registry"],
      metrics: [
        { value: "2,800+", label: "Retail stores supported in production" },
        { value: "HA", label: "Multi-master control plane architecture" },
        { value: "Air-Gapped", label: "Zero public internet dependency on-prem" }
      ],
      problem:
        "Edge/retail workloads needed resilient container orchestration inside a strictly isolated on-premises VMware vSphere environment with no direct outbound internet access.",
      architecture: ["VMware vSphere", "Private Mirror", "RKE2 Masters", "Worker Nodes", "Helm Charts", "Store Traffic"],
      approach: [
        "Architected a multi-master RKE2 topology for control-plane high availability and fault tolerance across vSphere hosts.",
        "Mirrored container images, OS packages, and Helm charts internally to support repeatable offline upgrades and rollbacks.",
        "Delivered the broader containerization strategy recognized with a Deloitte Applause Award in March 2024."
      ],
      snippetTitle: "rke2-config.yaml",
      snippet: `write-kubeconfig-mode: "0644"
cni: canal
tls-san:
  - rke2-api.internal.local
system-default-registry: registry.internal.local
disable:
  - rke2-ingress-nginx`
    },
    {
      id: "genai-mlops-platform",
      category: "ai",
      categoryLabel: "AI & ML",
      year: "2026",
      title: "GenAI Agents & MLOps Workflow Platform",
      summary:
        "Deployed machine learning services and generative AI agents across AWS and GCP, orchestrating pipelines with AWS AgentCore, SageMaker, Vertex AI Pipelines, Cloud Composer, and Langfuse observability.",
      impact: "AWS + GCP · Langfuse award",
      image: "assets/ai-system.jpg",
      imageAlt: "Layered frosted glass prism sculpture representing AI workflows and retrieval pathways",
      role: "Senior Consultant · Deloitte",
      stack: ["AWS AgentCore", "AWS SageMaker", "Vertex AI", "Kubeflow", "Cloud Composer", "Langfuse", "Python"],
      metrics: [
        { value: "Dual-Cloud", label: "GenAI & ML services across AWS and GCP" },
        { value: "Orchestrated", label: "Airflow, Vertex AI Pipelines & SageMaker" },
        { value: "Awarded", label: "Applause Award · Langfuse dashboards (Jan 2026)" }
      ],
      problem:
        "Data science and AI teams needed scalable, repeatable orchestration across both AWS and Google Cloud — plus visibility into GenAI agent latency and performance regressions in production.",
      architecture: ["Data Prep", "Airflow / Glue", "SageMaker / Vertex", "AgentCore", "Langfuse Trace", "Dashboards"],
      approach: [
        "Deployed ML services and generative AI agents across AWS and GCP with reproducible pipeline orchestration using Cloud Composer (Apache Airflow), Vertex AI Pipelines (Kubeflow), AWS SageMaker, and AWS AgentCore.",
        "Diagnosed and resolved complex Langfuse performance bottlenecks and built monitoring dashboards — earning a Deloitte Applause Award in January 2026.",
        "Supported data science teams with AWS Glue, Databricks Asset Bundles, Conda, and FastAPI service packaging."
      ],
      snippetTitle: "vertex_pipeline.py",
      snippet: `@dsl.pipeline(name="ml-training-and-deploy")
def ml_workflow(project: str, region: str, model_uri: str):
    prep = prepare_data_op(project=project, region=region)
    train = train_model_op(dataset=prep.outputs["output_dataset"])
    evaluate = eval_gate_op(model=train.outputs["model"])
    with dsl.If(evaluate.outputs["approved"] == True):
        deploy_endpoint_op(model=train.outputs["model"], uri=model_uri)`
    },
    {
      id: "secure-cicd-governance",
      category: "mlops",
      categoryLabel: "MLOps & Sec",
      year: "2025",
      title: "Secure CI/CD, OIDC & Policy Governance",
      summary:
        "Standardized end-to-end CI/CD pipelines for FastAPI, Spring Boot, React, and Node.js with SonarQube, Snyk, keyless OIDC, cross-account AWS IAM, OPA Gatekeeper, and Anthos Service Mesh.",
      impact: "Keyless OIDC · OPA + Snyk + SonarQube",
      image: "assets/mlops-pipeline.jpg",
      imageAlt: "Precision milled graphite blocks and sage glass plates arranged in linear flow",
      role: "Senior Consultant · Deloitte",
      stack: ["GitHub Actions", "OIDC", "OPA Gatekeeper", "SonarQube", "Snyk", "Anthos Service Mesh", "Dynatrace"],
      metrics: [
        { value: "4 Runtimes", label: "FastAPI, Spring Boot, React & Node.js pipelines" },
        { value: "Zero Keys", label: "Keyless OIDC & cross-account IAM trust policies" },
        { value: "Awarded", label: "Spot Award · Anthos Service Mesh (Dec 2022)" }
      ],
      problem:
        "Enterprise delivery teams across multiple cloud accounts needed consistent security gates, policy enforcement, and observability without long-lived static CI credentials.",
      architecture: ["GitHub PR", "Sonar + Snyk", "OIDC Auth", "Cross-Acct IAM", "OPA Gatekeeper", "Service Mesh"],
      approach: [
        "Built automated CI/CD workflows integrating unit testing, SonarQube code quality checks, Snyk vulnerability scanning, and JFrog artifact publishing.",
        "Configured cross-account cloud integrations, trust policies, IAM roles, and keyless OIDC authentication for pipelines.",
        "Enforced Kubernetes guardrails via OPA Gatekeeper and improved GKE observability/sidecar proxy management with Anthos Service Mesh and Dynatrace."
      ],
      snippetTitle: "ci-security-gate.yml",
      snippet: `permissions:
  id-token: write
  contents: read
jobs:
  build-and-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run unit tests & SonarQube
        run: pytest && sonar-scanner
      - name: Snyk security scan
        uses: snyk/actions/python@master`
    },
    {
      id: "digitalocean-aws-migration",
      category: "devops",
      categoryLabel: "DevOps & Cloud",
      year: "2021",
      title: "DigitalOcean to AWS Fleet Migration",
      summary:
        "Migrated 40+ web, database, and DNS applications from DigitalOcean to AWS within one month while managing 90+ Linux servers running LEMP/LAMP stacks.",
      impact: "40+ apps in 1 mo · 90+ Linux hosts",
      image: "assets/gpu-cluster.jpg",
      imageAlt: "Server blades and structured network cabling representing cloud migration",
      role: "System Administrator · Skovian",
      stack: ["AWS", "Linux", "LEMP / LAMP", "Nginx", "Apache", "SSL/TLS", "DNS", "Bash"],
      metrics: [
        { value: "40+", label: "Web, database & DNS apps migrated in 1 month" },
        { value: "90+", label: "Linux production servers managed" },
        { value: "Awarded", label: "Employee of the Month · Skovian" }
      ],
      problem:
        "Production workloads spread across DigitalOcean droplets needed rapid consolidation onto AWS with minimal disruption, hardened SSL/TLS, and clean DNS cutovers.",
      architecture: ["DO Droplets", "Audit & Backup", "AWS Setup", "DB Sync", "DNS Cutover", "SSL / Ops"],
      approach: [
        "Planned and executed cutovers for 40+ web, database, and DNS applications from DigitalOcean to AWS inside a single month.",
        "Managed 90+ Linux servers (LEMP/LAMP) with automated Shell maintenance scripts to eliminate repetitive manual tasks.",
        "Maintained SSL/TLS certificates and DNS records for high-traffic web services."
      ],
      snippetTitle: "backup_and_check.sh",
      snippet: `#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +%Y%m%d-%H%M)
tar -czf "/backups/www-\${STAMP}.tar.gz" /var/www/
nginx -t && systemctl is-active --quiet nginx`
    }
  ],

  pipeline: [
    {
      id: "orchestrate",
      num: "01",
      title: "Data & ML Workflows",
      subtitle: "Batch & pipeline orchestration",
      slo: "AWS + GCP",
      desc: "Automating data preparation and ML training pipelines across AWS Glue, SageMaker, Vertex AI Pipelines (Kubeflow), Cloud Composer (Apache Airflow), and Databricks Asset Bundles.",
      tools: ["Vertex AI Pipelines", "Kubeflow", "Cloud Composer", "AWS SageMaker", "AWS Glue", "Databricks"],
      filename: "dag_ml_pipeline.py",
      code: `with DAG("ml_retrain_pipeline", schedule="@weekly", catchup=False) as dag:
    ingest = PythonOperator(task_id="ingest_data", python_callable=run_glue_job)
    train  = PythonOperator(task_id="train_model", python_callable=launch_sagemaker)
    verify = PythonOperator(task_id="verify_metrics", python_callable=check_thresholds)
    ingest >> train >> verify`
    },
    {
      id: "provision",
      num: "02",
      title: "Infrastructure as Code",
      subtitle: "Repeatable cloud foundations",
      slo: "Terraform + CFN",
      desc: "Provisioning AWS, GCP, and on-prem VMware vSphere environments with Terraform, AWS CloudFormation, Helm charts, and cross-account IAM/trust policies — plus self-service onboarding via Scriptify.",
      tools: ["Terraform", "AWS CloudFormation", "Helm", "VMware vSphere", "Boto3", "Cloud SDK"],
      filename: "irsa_role.tf",
      code: `resource "aws_iam_role" "workload_irsa" {
  name               = "\${var.service_name}-irsa"
  assume_role_policy = data.aws_iam_policy_document.oidc_trust.json
}

resource "aws_iam_role_policy_attachment" "secrets_read" {
  role       = aws_iam_role.workload_irsa.name
  policy_arn = var.secrets_policy_arn
}`
    },
    {
      id: "ci-security",
      num: "03",
      title: "CI/CD & Security Gates",
      subtitle: "Keyless builds & scanning",
      slo: "OIDC + Snyk + Sonar",
      desc: "End-to-end GitHub Actions pipelines for FastAPI, Spring Boot, React, and Node.js with unit tests, SonarQube quality gates, Snyk vulnerability scanning, JFrog artifacts, and keyless OIDC auth.",
      tools: ["GitHub Actions", "OIDC", "SonarQube", "Snyk", "JFrog", "Docker"],
      filename: "pipeline.yml",
      code: `permissions:
  id-token: write
  contents: read
steps:
  - uses: actions/checkout@v4
  - run: npm test && sonar-scanner
  - uses: snyk/actions/node@master
  - run: docker build -t $JFROG_REGISTRY/$APP:$GITHUB_SHA .`
    },
    {
      id: "deploy",
      num: "04",
      title: "Kubernetes & Serverless",
      subtitle: "Right-sized runtime delivery",
      slo: "RKE2 · GKE · Cloud Run",
      desc: "Operating HA multi-master RKE2 clusters in air-gapped environments alongside managed GKE and serverless Google Cloud Run deployments — governed by OPA Gatekeeper admission policies.",
      tools: ["Kubernetes", "RKE2", "GKE", "Cloud Run", "OPA Gatekeeper", "Anthos Service Mesh"],
      filename: "opa-constraint.yaml",
      code: `apiVersion: constraints.gatekeeper.sh/v1beta1
kind: K8sRequiredLabels
metadata:
  name: require-owner-label
spec:
  match:
    kinds: [{ apiGroups: [""], kinds: ["Namespace"] }]
  parameters:
    labels: ["owner", "environment"]`
    },
    {
      id: "observe",
      num: "05",
      title: "Observability & AI Ops",
      subtitle: "Monitoring & LLM tracing",
      slo: "Dynatrace + Langfuse",
      desc: "Maintaining production reliability with Dynatrace, Anthos Service Mesh sidecar telemetry, LiteLLM virtual key governance, and Langfuse tracing/dashboards for GenAI agent performance.",
      tools: ["Langfuse", "LiteLLM", "Dynatrace", "Anthos Service Mesh", "Python", "Bash"],
      filename: "litellm_route.yaml",
      code: `general_settings:
  master_key: os.environ/LITELLM_MASTER_KEY
  success_callback: ["langfuse"]
  failure_callback: ["langfuse"]`
    }
  ],

  capabilities: [
    {
      title: "MLOps & AI/ML Engineering",
      subtitle: "Scalable workflows, GenAI agent deployment & governance",
      items: [
        {
          name: "GenAI Agents & LLM Platform Ops",
          desc: "Deploying generative AI agents across AWS and GCP using AWS AgentCore, LiteLLM key management, and Langfuse observability dashboards."
        },
        {
          name: "ML Workflow Orchestration",
          desc: "Building scalable pipelines with Vertex AI Pipelines (Kubeflow), Cloud Composer (Apache Airflow), AWS SageMaker, AWS Glue, and Databricks Asset Bundles."
        },
        {
          name: "Python, APIs & Automation",
          desc: "Service packaging and platform scripting with FastAPI, Python, Boto3, Google Cloud SDK, Bash/Shell, psycopg, Conda, and Jupyter."
        },
        {
          name: "Data & ML Foundations",
          desc: "Supporting data science workflows with practical experience in pandas (basic), scikit-learn (basic), and PostgreSQL provisioning."
        }
      ]
    },
    {
      title: "DevOps, Cloud & Security",
      subtitle: "Cloud-native infrastructure across AWS, GCP & on-prem",
      items: [
        {
          name: "Kubernetes & Serverless Architecture",
          desc: "HA multi-master RKE2 in air-gapped VMware vSphere, GKE, Google Cloud Run migrations, Docker, and parameterized Helm charts."
        },
        {
          name: "Infrastructure as Code & Self-Service",
          desc: "Terraform, AWS CloudFormation, architecture diagramming (draw.io), and internal developer portals like Scriptify."
        },
        {
          name: "CI/CD, Security & Policy",
          desc: "GitHub Actions pipelines for FastAPI, Spring Boot, React & Node.js with SonarQube, Snyk, JFrog, OPA Gatekeeper, keyless OIDC, and cross-account IAM."
        },
        {
          name: "Observability & Linux Systems",
          desc: "Anthos Service Mesh sidecar proxies, Dynatrace monitoring, and deep administration of RHEL, SUSE Linux, Ubuntu, and LEMP/LAMP fleets."
        }
      ]
    }
  ],

  stack: [
    { label: "Cloud & IaC", items: "AWS · GCP · Kubernetes · RKE2 · GKE · Cloud Run · Docker · Helm · Terraform · CloudFormation" },
    { label: "MLOps & AI/ML", items: "Vertex AI · AWS SageMaker · AgentCore · Kubeflow · Cloud Composer · AWS Glue · Databricks Bundles · Langfuse · LiteLLM" },
    { label: "Security & Obs", items: "OPA Gatekeeper · OIDC · AWS IRSA & IAM · Anthos Service Mesh · Snyk · SonarQube · Dynatrace" },
    { label: "Code & Tooling", items: "Python · Bash · Boto3 · Cloud SDK · FastAPI · PostgreSQL · psycopg · GitHub Actions · JFrog · Jira · Confluence" }
  ],

  experience: [
    {
      period: "April 2021 — Present",
      location: "Pune, India",
      role: "Senior Consultant – Forward Deployed Engineer (FDE), DevOps & AI",
      company: "Deloitte",
      summary: "Key engagements: Pfizer (Healthcare) and Kroger (Consumer). Leading a team of 3 DevOps engineers across capacity planning, architecture reviews, and root cause analysis.",
      bullets: [
        "Operated as a Forward Deployed Engineer (FDE) embedded with enterprise client, internal engineering, and product teams — translating technical requirements directly into architecture designs, implementation plans, and production AI/ML and cloud deliverables.",
        "Designed and built Scriptify, a developer self-service portal automating starter app deployment (backend infrastructure, CI/CD pipelines, AWS IRSA roles, secrets, and Helm charts), PostgreSQL database/user provisioning, and LiteLLM key management.",
        "Deployed multiple machine learning services and generative AI agents across AWS and Google Cloud environments.",
        "Led migration of a GKE-based architecture to Google Cloud Run, achieving reported cost savings of 90% and a 40% increase in performance.",
        "Orchestrated AI/ML workflows using AWS AgentCore, SageMaker, Cloud Composer (Apache Airflow), and Vertex AI Pipelines (Kubeflow).",
        "Designed and configured a highly available, multi-master RKE2 Kubernetes cluster in an air-gapped on-premises VMware vSphere environment supporting 2,800+ stores.",
        "Implemented OPA Gatekeeper for policy management, keyless OIDC authentication, cross-account IAM/trust policies, and Anthos Service Mesh for observability and sidecar proxies.",
        "Built end-to-end CI/CD pipelines for FastAPI, Spring Boot, React, and Node.js applications integrating unit testing, SonarQube, and Snyk security scanning.",
        "Created solution architecture diagrams and provisioned infrastructure as code using Terraform and AWS CloudFormation.",
        "Earned seven Deloitte Applause and Spot Awards for delivery, automation, containerization, release coordination, and operational improvements."
      ]
    },
    {
      period: "Sept 2020 — Mar 2021",
      location: "Pune, India",
      role: "System Administrator – Linux & AWS",
      company: "Skovian",
      summary: "Managed cloud migrations and production Linux infrastructure for web and database platforms.",
      bullets: [
        "Migrated more than 40 web, database, and DNS applications from DigitalOcean to AWS within one month; recognized as Employee of the Month.",
        "Configured and managed a fleet of 90+ Linux servers running LEMP/LAMP stacks and automated routine maintenance to reduce manual intervention.",
        "Managed SSL/TLS configurations and DNS for high-traffic web servers."
      ]
    },
    {
      period: "Mar 2020 — Aug 2020",
      location: "Pune, India",
      role: "System Administrator – Linux & AWS",
      company: "Softenger",
      summary: "Administered virtualized Linux web infrastructure with a focus on performance, hardening, and automation.",
      bullets: [
        "Improved Linux web server performance by 40% by identifying resource bottlenecks and disabling unnecessary processes.",
        "Automated recurring maintenance, backup, and alerting tasks using Shell scripting to reduce manual effort and human error.",
        "Managed user access, server hardening, and logging for Apache and Nginx web servers on VMware vSphere infrastructure."
      ]
    }
  ],

  certifications: [
    { name: "Anthropic Claude Certified Architect – Foundations", date: "Dec 2026" },
    { name: "AWS Certified AI Practitioner", date: "Apr 2025" },
    { name: "HashiCorp Certified: Terraform Associate", date: "Dec 2022" },
    { name: "AWS Certified Solutions Architect – Professional", date: "Mar 2022" },
    { name: "AWS Certified Solutions Architect – Associate", date: "Dec 2020" },
    { name: "Red Hat Certified System Administrator (RHCSA)", date: "Mar 2018" }
  ],

  awards: [
    { title: "Applause Award, Deloitte", date: "Jan 2026", detail: "Resolved complex Langfuse performance issues and established monitoring dashboards." },
    { title: "Applause Award, Deloitte", date: "Sep 2025", detail: "Automated manual activities and improved efficiency and deliverable quality." },
    { title: "Spot Award, Deloitte", date: "Apr 2025", detail: "Coordinated with the client and successfully delivered Release 1." },
    { title: "Applause Award, Deloitte", date: "Dec 2024", detail: "Delivered critical client OKRs on time." },
    { title: "Applause Award, Deloitte", date: "Mar 2024", detail: "Delivered the client containerization strategy." },
    { title: "Spot Award, Deloitte", date: "Dec 2022", detail: "Implemented GKE sidecar proxy using Anthos Service Mesh, improving observability." },
    { title: "Applause Award, Deloitte", date: "Aug 2022", detail: "Delivered GKE-to-Cloud Run migration with reported 90% cost savings and 40% performance improvement." },
    { title: "Employee of the Month, Skovian", date: "2020–21", detail: "Completed DigitalOcean-to-AWS application and database migrations within one month." }
  ],

  education: {
    degree: "Bachelor of Engineering (Computer Engineering)",
    institution: "Gokhale College of Engineering (Pune University)",
    meta: "2019 · First Class · Nashik, Maharashtra"
  }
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
  $("#hero-metrics").innerHTML = PORTFOLIO_DATA.profile.metrics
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
      <span class="pipeline-slo">${escapeHtml(stage.slo)}</span>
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

  $("[data-copy-pipeline]", detail).addEventListener("click", () =>
    copyText(stage.code, `Copied ${stage.filename}`)
  );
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

function renderCredentials() {
  $("#certs-list").innerHTML = PORTFOLIO_DATA.certifications
    .map(
      (c) => `
      <div class="cred-row">
        <span class="cred-title">${escapeHtml(c.name)}</span>
        <span class="cred-date">${escapeHtml(c.date)}</span>
      </div>`
    )
    .join("");

  const edu = PORTFOLIO_DATA.education;
  $("#education-block").innerHTML = `
    <div class="edu-card">
      <p class="cred-title">${escapeHtml(edu.degree)}</p>
      <p class="cred-sub">${escapeHtml(edu.institution)}</p>
      <p class="cred-date" style="margin-top:6px">${escapeHtml(edu.meta)}</p>
    </div>`;

  $("#awards-list").innerHTML = PORTFOLIO_DATA.awards
    .map(
      (a) => `
      <div class="cred-row cred-row-stack">
        <div class="cred-row-top">
          <span class="cred-title">${escapeHtml(a.title)}</span>
          <span class="cred-date">${escapeHtml(a.date)}</span>
        </div>
        <p class="cred-sub">${escapeHtml(a.detail)}</p>
      </div>`
    )
    .join("");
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
        <text x="${x + boxW / 2}" y="50" text-anchor="middle" fill="var(--text)" font-family="JetBrains Mono, monospace" font-size="10.2" font-weight="500">${escapeHtml(label)}</text>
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
      <h3>Context</h3>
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
      <h4>Summary</h4>
      <p style="font-size:13.5px;color:var(--text-muted);line-height:1.6">${escapeHtml(p.summary)}</p>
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
      <h4>Certifications</h4>
      <ul style="padding-left:18px;font-size:13.5px;color:var(--text-muted);line-height:1.6">
        ${PORTFOLIO_DATA.certifications.map((c) => `<li><strong style="color:var(--text)">${escapeHtml(c.name)}</strong> — ${escapeHtml(c.date)}</li>`).join("")}
      </ul>
    </div>

    <div class="resume-block">
      <h4>Education</h4>
      <p style="font-size:13.5px;color:var(--text-muted)">
        <strong style="color:var(--text)">${escapeHtml(PORTFOLIO_DATA.education.degree)}</strong> · ${escapeHtml(PORTFOLIO_DATA.education.institution)} (${escapeHtml(PORTFOLIO_DATA.education.meta)})
      </p>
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
   Navigation, Scroll & Init
   ========================================================================== */

function initInteractions() {
  const header = $("#site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  $("#hero-copy-email").addEventListener("click", () =>
    copyText(PORTFOLIO_DATA.profile.email, `Copied ${PORTFOLIO_DATA.profile.email}`)
  );

  $("#open-resume-btn").addEventListener("click", openResumeModal);

  $("#modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeModal();
  });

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
      { threshold: 0.04 }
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
  renderCredentials();
  renderContactLinks();
  initInteractions();
});
