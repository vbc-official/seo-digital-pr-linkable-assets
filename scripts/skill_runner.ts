import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "311",
  "slug": "seo-digital-pr-linkable-assets",
  "title": "Creating Original Data Studies and Tools That Earn Editorial Links",
  "description": "Designs link-worthy original research studies, interactive calculators, and industry benchmarks paired with targeted journalist outreach to earn high-authority editorial backlinks.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Available Data or Tool Concept",
      "detail": "Internal anonymized dataset, survey plan, public API combination, or interactive calculator idea."
    },
    {
      "field": "Target Publications & Link Audience",
      "detail": "Trade journals, tech/business press, industry newsletters, and resource-page curators."
    },
    {
      "field": "Commercial Target Pages",
      "detail": "Money pages on the domain that should receive internal link equity from the asset."
    },
    {
      "field": "Production Constraints",
      "detail": "Available engineering, design, and data-cleaning resources and launch timeline."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Validate the Hook and Newsworthiness",
      "actions": [
        "Formulate 3-5 testable hypotheses or calculator outputs that challenge conventional wisdom or quantify a timely industry shift.",
        "Check whether similar studies exist and identify a fresher angle, larger sample, or cleaner interactive UX."
      ]
    },
    {
      "stepTitle": "Analyze Data and Document Methodology",
      "actions": [
        "Clean the dataset, calculate statistically sound headline findings (medians, YoY deltas, regional splits), and verify every number.",
        "Write a concise Methodology section stating sample size, timeframe, and data definitions."
      ]
    },
    {
      "stepTitle": "Build the Linkable Asset Page",
      "actions": [
        "Lead with the top 3-5 key findings in scannable bullets, followed by clean charts/tables with clear source attribution.",
        "Include contextual internal links from the asset to relevant product or pillar pages."
      ]
    },
    {
      "stepTitle": "Build a Segmented Journalist and Creator List",
      "actions": [
        "Identify reporters and newsletter authors who recently covered the exact topic or cited similar data studies.",
        "Segment pitches by angle (national trend vs. local/vertical breakdown)."
      ]
    },
    {
      "stepTitle": "Execute Concise Pitch Outreach and Measure Links",
      "actions": [
        "Write 120-word pitches leading with the single sharpest data point, link to the study, and offer an exclusive quote or raw chart.",
        "Track referring domains, anchor diversity, and downstream ranking lift on internally linked target pages."
      ]
    }
  ],
  "rules": [
    "Pitch Length Rule: Keep outreach emails <= 150 words; put the headline stat in the subject line or first sentence.",
    "Methodology Rule: Every data study must state sample size (N), date window, and calculation formula.",
    "Link Equity Bridge: Include 2-4 natural internal links from the asset to priority commercial or hub pages."
  ],
  "pitfalls": [
    "Running a 50-person survey and presenting it as definitive industry-wide fact without noting sample limits.",
    "Gating the data study behind an email signup form, which kills journalist citations.",
    "Sending generic mass-blasted pitches to irrelevant beats."
  ],
  "checklist": [
    "Linkable asset concept brief with headline findings, methodology statement, and chart specifications.",
    "Page wireframe with internal link bridges to commercial target URLs.",
    "Segmented media/newsletter outreach list criteria and 3 personalized pitch templates.",
    "Campaign scorecard tracking outreach replies, referring domains earned, and internal-target rank movement."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
