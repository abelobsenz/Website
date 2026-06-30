// Shared data + small helpers for the STEMbyAbe UI kit.

const ARTICLES = [
  { id: 1, date: "Feb 26, 2024",  topic: "math",   glyph: "\u03A3", title: "Factoring the Sum/Difference of nth Odd Powers with De Moivre's Theorem and Roots of Unity", dek: "An alternate factorization form, and a useful equality for evaluating trigonometric summations." },
  { id: 2, date: "Mar 31, 2024",  topic: "crypto", glyph: "\uD83D\uDD10", title: "Python Implementation of the Quadratic Sieve Algorithm to Break RSA", dek: "Learning the quadratic sieve and writing (with help) an algorithm that employs it to break RSA." },
  { id: 3, date: "May 29, 2024",  topic: "bio",    glyph: "\u25EF", title: "Magnetic Field Generation for Tau Disaggregation in Alzheimer's Disease, Part 1", dek: "Therapeutic motivations for exposing Tau protein to static and alternating magnetic fields \u2014 and my DIY field generator." },
  { id: 4, date: "Jun 20, 2024",  topic: "bio",    glyph: "\u25EF", title: "Magnetic Field Generation for Tau Disaggregation in Alzheimer's Disease, Part 2: Potential Mechanisms", dek: "Fully outlining the physiological mechanisms behind magnetic-field therapy for Alzheimer's." },
  { id: 5, date: "Jun 21, 2024",  topic: "math",   glyph: "\u03A3", title: "Extending Roots of Unity Factorization to the Sum and Difference of nth Even Powers", dek: "A supplement to the first article \u2014 plus trickier trigonometric summations as exercises for the reader!" },
  { id: 6, date: "Oct 12, 2024",  topic: "math",   glyph: "\u03A3", title: "Generalized Evaluation of Ordered Sums of Cosine Products in an Arithmetic Sequence", dek: "A closed-form expression for the ordered sum of cosine products, derived from my nth-odd-power formula." },
  { id: 7, date: "Aug 12, 2024",  topic: "bio",    glyph: "\u25EF", title: "The Confluence Analysis Program (CAP) \u2014 My First Published Software", dek: "Software I designed to determine the area of a plate covered by cell bodies. Published on Preprints.org." },
  { id: 8, date: "Jan 26, 2025",  topic: "ml",     glyph: "\u2202", title: "Gradient Descent & the Adam Optimizer", dek: "The workhorse algorithm of ML \u2014 with a Python implementation for the M3 modeling competition next month." },
  { id: 9, date: "Apr 24, 2026",  topic: "math",   glyph: "\u03A3", title: "Lattice Point Visibility Along Powers of Polynomials", dek: "My first peer-reviewed math paper with Tristan Phillips \u2014 proving the Visibility Density Conjecture of Chaubey and Pandey for a large class of polynomials. Published on arXiv (math.NT)." },
];

const TOPICS = [
  { id: "all",    label: "All \u00B7 9",        glyph: "",        color: "var(--ink-900)" },
  { id: "math",   label: "Math",                glyph: "\u03A3", color: "var(--signal-600)" },
  { id: "ml",     label: "Machine Learning",    glyph: "\u2202", color: "var(--plasma)" },
  { id: "bio",    label: "Biology",             glyph: "\u25EF", color: "var(--moss)" },
  { id: "crypto", label: "Cryptography",        glyph: "\uD83D\uDD10", color: "var(--ink-600)" },
];

const SERVICES = [
  { num: "01 / Tutoring", glyph: "\u03A3", title: "Math & CS Tutoring",         body: "One-on-one help for middle and high-school students in algebra through calculus, intro CS, and physics. I teach the way I wish I'd been taught.", price: "$40", unit: "/hr",          cta: "Book a session"  },
  { num: "02 / Test Prep", glyph: "\u221A", title: "SAT / ACT Tutoring",        body: "Targeted prep for the SAT and ACT \u2014 math, reading, writing, and science sections. I scored a 36 on the ACT and break down the strategies that actually move scores.", price: "$40", unit: "/hr",          cta: "Book a session"  },
  { num: "03 / Build",    glyph: "\u2202", title: "Custom Python & ML Tools",   body: "Scientific scripts, data pipelines, ML models, and small analysis programs \u2014 informed by my graduate coursework in NLP and my published cell-confluence tool, CAP.", price: "Priced", unit: " by project", cta: "Start a project" },
  { num: "04 / Consulting", glyph: "\u2207", title: "AI Integration for Businesses", body: "Practical help bringing AI into the systems your business already runs on \u2014 replacing manual, repetitive work with automation, modernizing aging tools, and connecting data and workflows that currently live in separate silos. As a software-engineering intern at Interactive Brokers I rebuilt legacy data pipelines in Python and stood up an authenticated backend for real-time analytics, so I bring hands-on experience with the kind of upgrades that hold up in production.", price: "Priced", unit: " by project", cta: "Talk through your systems" },
];

const THUMB_GRADIENT = {
  math:   "linear-gradient(135deg,#1C2547 0%,#445084 100%)",
  ml:     "linear-gradient(135deg,#2B1833 0%,#E0457B 100%)",
  bio:    "linear-gradient(135deg,#213522 0%,#6A8E4E 100%)",
  crypto: "linear-gradient(135deg,#1C2547 0%,#0B1020 100%)",
  phys:   "linear-gradient(135deg,#0E3A42 0%,#5CC8D7 100%)",
};

function topicGradient(t) { return THUMB_GRADIENT[t] || THUMB_GRADIENT.math; }

// --- Announcement (site-wide banner) ----------------------------------------
const ANNOUNCEMENT = {
  pill: "New paper",
  title: "Lattice Point Visibility Along Powers of Polynomials",
  meta: "arXiv:2604.23050 · math.NT · with Tristan Phillips",
  href: "https://arxiv.org/abs/2604.23050",
  pdf:  "https://arxiv.org/pdf/2604.23050",
  articleId: 9,
};

// --- Featured GitHub project (auto-curated, kept in sync by hand) -----------
const FEATURED_PROJECT = {
  name: "qwen-harness",
  url: "https://github.com/abelobsenz/qwen-harness",
  language: "Python",
  updated: "May 11, 2026",
  blurb:
    "A local tool-calling agent stack built on Qwen3.6-35B-A3B with DFlash speculative decoding for Apple Silicon (MLX). " +
    "Includes an audit gate, loop guard, refusal caps, mixed-precision KV cache, a suite of web / SEC / arXiv / GitHub tools, " +
    "and a 15-prompt finance evaluation driver.",
  tags: ["MLX", "Speculative decoding", "Agents", "Tool use", "Finance eval"],
};

// --- Social links / quick CTAs ----------------------------------------------
const SOCIALS = [
  { id: "github",   label: "GitHub",   href: "https://github.com/abelobsenz",                              external: true },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/abraham-lobsenz-6b12a0313/",     external: true },
  { id: "email",    label: "Email",    href: "mailto:aelobsenz@gmail.com",                                 external: false },
  { id: "resume",   label: "Resume",   href: "assets/Abraham_Lobsenz_Resume.pdf",                          external: false, download: "Abraham_Lobsenz_Resume.pdf" },
];

Object.assign(window, { ARTICLES, TOPICS, SERVICES, ANNOUNCEMENT, FEATURED_PROJECT, SOCIALS, topicGradient });
