import { Story, RadarAlert, SavedArticle } from '../types';

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story-1',
    headline: 'Autonomous Coding Agents Cross 65% Benchmark on SWE-bench Verified',
    publisher: 'MIT Technology Review',
    publisherInitials: 'M',
    publisherColor: '#202124',
    timeAgo: '28m ago',
    groundedSources: 8,
    beat: 'Agentic AI',
    isBreaking: true,
    tldrBullets: [
      'Frontier labs demonstrated multi-step autonomous code refactoring spanning full repository contexts without context-window truncation.',
      'Zero-shot tool use latency dropped 42% through speculative execution pipelines and compiled deterministic runtime environments.',
      'Evaluation highlights persistent edge cases in distributed stateful integration tests requiring architectural manual override.'
    ],
    roleImpact: {
      'Software Engineer': 'Direct impact on daily pull-request workflows. Agentic linting, automated regression suite generation, and multi-file dependency updates are graduating from experimental tooling to standard CI/CD step primitives.',
      'Product Manager': 'Engineering sprint velocity expected to increase 35% for refactoring cycles. Reprioritize technical debt backlog and establish metrics for agent-authored PR review thoroughness.',
      'Founder / Exec': 'Lowers engineering headcount barrier for early-stage prototyping while intensifying standard testing rigor. Competitive moats shift from writing boilerplate code to domain-specific system design.'
    },
    url: 'https://news.ycombinator.com',
    coverageCount: 14
  },
  {
    id: 'story-2',
    headline: 'Open Weights Mixture-of-Experts Match Proprietary 70B Baselines on Production Inference',
    publisher: 'VentureBeat',
    publisherInitials: 'VB',
    publisherColor: '#006D2B',
    timeAgo: '1h ago',
    groundedSources: 6,
    beat: 'Cloud & Infra',
    isBreaking: false,
    tldrBullets: [
      'Sparse activation routes only 12B active parameters per token, reducing VRAM memory bandwidth pressure across consumer clusters.',
      'Throughput yields up to 138 tokens/second on unified dual-node GPU servers under FP8 quantization regimes.',
      'Decoupled routing architecture provides robust fallback mechanisms during burst inference peaks with zero latency spikes.'
    ],
    roleImpact: {
      'Software Engineer': 'Drastic reduction in per-token self-hosting expenditures. Teams can migrate internal agent routines away from commercial API rate-limits without sacrificing coding accuracy.',
      'Product Manager': 'Unlocks offline and edge feature feasibility previously blocked by expensive token pricing. Margins on generative AI features improve by up to 60%.',
      'Founder / Exec': 'Significant gross margin improvement for AI SaaS businesses. Eliminates single-vendor cloud dependency risks and addresses data sovereignty requirements.'
    },
    url: 'https://venturebeat.com',
    coverageCount: 9
  },
  {
    id: 'story-3',
    headline: 'Mechanistic Interpretability Discovers Circuit Specialization in Reasoning Loops',
    publisher: 'ArXiv Intelligence',
    publisherInitials: 'AX',
    publisherColor: '#BA1A1A',
    timeAgo: '3h ago',
    groundedSources: 'Peer-Reviewed',
    beat: 'Agentic AI',
    isBreaking: false,
    tldrBullets: [
      'Sparse autoencoders isolate specific induction attention heads dedicated exclusively to backtracking and mathematical counterfactual checks.',
      'Ablation tests confirm that suppressive steering vectors can eliminate up to 74% of simulated hallucination loops in chain-of-thought traces.',
      'Mathematical proofs outline polynomial bounds on reasoning depth before latent noise collapses output coherence.'
    ],
    roleImpact: {
      'Software Engineer': 'Enables deterministic runtime intervention filters. Rather than prompting guardrails, developers can inject linear steering vectors directly into intermediate layer activations.',
      'Product Manager': 'Dramatically improves reliability in mission-critical applications (fintech, healthcare). Hallucination mitigation can now be audited deterministically.',
      'Founder / Exec': 'Provides defensive IP and enterprise compliance assurances needed to sell generative AI reasoning solutions to highly regulated enterprise buyers.'
    },
    url: 'https://arxiv.org',
    coverageCount: 5
  },
  {
    id: 'story-4',
    headline: 'Enterprise Multi-Agent Orchestration Standards Finalized for Cloud Deployments',
    publisher: 'Cloud Native Quarterly',
    publisherInitials: 'CN',
    publisherColor: '#1A73E8',
    timeAgo: '4h ago',
    groundedSources: 11,
    beat: 'Product & Strategy',
    isBreaking: false,
    tldrBullets: [
      'Open telemetry standards adopted for distributed agent event tracking, subagent handoffs, and tool execution logs.',
      'Unified schema eliminates brittle custom JSON wrappers across disparate LLM inference gateways.',
      'Kubernetes operator simplifies deployment of persistent stateful agent sidecars with automated memory pruning.'
    ],
    roleImpact: {
      'Software Engineer': 'Standardized interfaces for agent-to-agent RPC calls. Eliminates protocol translation layer boilerplate across microservices.',
      'Product Manager': 'Enables composable feature roadmaps where specialized agents can be plugged into existing workflow engines without re-architecting.',
      'Founder / Exec': 'Accelerates ecosystem interoperability and vendor portability, reducing lock-in risks across cloud infrastructure.'
    },
    url: 'https://techcrunch.com',
    coverageCount: 12
  }
];

export const INITIAL_RADAR_ALERTS: RadarAlert[] = [
  {
    id: 'alert-1',
    urgency: 'CRITICAL',
    headline: 'OpenAI deploys updated safety guardrails for real-time voice protocol.',
    timeAgo: '12m ago',
    source: 'Verified by 5 newsrooms'
  },
  {
    id: 'alert-2',
    urgency: 'HARDWARE',
    headline: 'NVIDIA announces next-gen interconnect speeds reaching 1.8TB/s across NVLink 6 clusters.',
    timeAgo: '45m ago',
    source: 'Semiconductor Daily'
  },
  {
    id: 'alert-3',
    urgency: 'POLICY',
    headline: 'US Senate AI Caucus drafts new frontier compute reporting thresholds for clusters > 10^26 FLOPs.',
    timeAgo: '1h ago',
    source: 'Congressional Gazette'
  }
];

export const INITIAL_SAVED_ARTICLES: SavedArticle[] = [
  {
    id: 'saved-1',
    title: 'Designing Resilient Tool-Calling Pipelines with Structured Outputs',
    source: 'ACM Queue • 6 min read',
    progressPercent: 85,
    url: 'https://acm.org'
  },
  {
    id: 'saved-2',
    title: 'Latency Profiling of DeepSeek-V3 FP8 KV Cache on Hopper Architecture',
    source: 'Hugging Face Research • 12 min read',
    progressPercent: 0,
    url: 'https://huggingface.co'
  },
  {
    id: 'saved-3',
    title: 'Comparative Analysis of Speculative Decoding Algorithms in Production',
    source: 'Towards Data Science • 8 min read',
    progressPercent: 40,
    url: 'https://towardsdatascience.com'
  }
];
