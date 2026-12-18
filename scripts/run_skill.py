#!/usr/bin/env python3
"""Python runner and input validator for seo-digital-pr-linkable-assets."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
