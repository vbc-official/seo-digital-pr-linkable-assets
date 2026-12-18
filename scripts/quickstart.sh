#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="311"
SKILL_SLUG="seo-digital-pr-linkable-assets"
REPO_URL="https://github.com/vbc-official/seo-digital-pr-linkable-assets.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Available Data or Tool Concept" "Internal anonymized dataset, survey plan, public API combination, or interactive calculator idea."
  printf '  - %s: %s\n' "Target Publications & Link Audience" "Trade journals, tech/business press, industry newsletters, and resource-page curators."
  printf '  - %s: %s\n' "Commercial Target Pages" "Money pages on the domain that should receive internal link equity from the asset."
  printf '  - %s: %s\n' "Production Constraints" "Available engineering, design, and data-cleaning resources and launch timeline."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Linkable asset concept brief with headline findings, methodology statement, and chart specifications."
  printf '%s\n' "2. [ ] Page wireframe with internal link bridges to commercial target URLs."
  printf '%s\n' "3. [ ] Segmented media/newsletter outreach list criteria and 3 personalized pitch templates."
  printf '%s\n' "4. [ ] Campaign scorecard tracking outreach replies, referring domains earned, and internal-target rank movement."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
