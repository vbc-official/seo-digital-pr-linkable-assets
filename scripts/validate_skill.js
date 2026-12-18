#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
