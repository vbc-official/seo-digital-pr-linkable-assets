# Creating Original Data Studies and Tools That Earn Editorial Links (Tạo nghiên cứu dữ liệu và công cụ gốc thu hút backlink báo chí)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-digital-pr-linkable-assets` | **License:** MIT

- **EN:** Designs link-worthy original research studies, interactive calculators, and industry benchmarks paired with targeted journalist outreach to earn high-authority editorial backlinks.
- **VI:** **Tạo nghiên cứu dữ liệu và công cụ gốc thu hút backlink báo chí** - Xây dựng các báo cáo nghiên cứu gốc, công cụ tính toán tương tác và chuẩn mực ngành kết hợp chiến dịch tiếp cận nhà báo mục tiêu để đạt được backlink uy tín cao.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Creating Original Data Studies and Tools That Earn Editorial Links** (**Tạo nghiên cứu dữ liệu và công cụ gốc thu hút backlink báo chí**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Building high-DR editorial backlinks without buying links or spamming generic guest posts.
- Turning internal product telemetry, anonymized user benchmarks, or public datasets into newsworthy reports.
- Launching free calculators, graders, or open-source utilities that naturally attract citations.
- Planning a quarterly digital PR campaign to boost domain authority for competitive commercial pages.

**Sample Prompts (EN / VI):**
- *"Use `seo-digital-pr-linkable-assets` to execute Creating Original Data Studies and Tools That Earn Editorial Links for my current project."*
- *"Áp dụng skill `seo-digital-pr-linkable-assets` (Tạo nghiên cứu dữ liệu và công cụ gốc thu hút backlink báo chí) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Creating Original Data Studies and Tools That Earn Editorial Links."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Journalists and writers link to primary data, surprising findings, and useful tools, never to thinly disguised sales pitches.
- Keep methodology transparent (sample size, date range, collection method, limitations) so credible publications trust and cite the work.
- Design the asset's URL, headline, and embeddable charts for effortless citation and sharing.
- Bridge earned link equity to commercial pages via clean contextual internal links from the linkable asset.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Available Data or Tool Concept** | Internal anonymized dataset, survey plan, public API combination, or interactive calculator idea. |
| **Target Publications & Link Audience** | Trade journals, tech/business press, industry newsletters, and resource-page curators. |
| **Commercial Target Pages** | Money pages on the domain that should receive internal link equity from the asset. |
| **Production Constraints** | Available engineering, design, and data-cleaning resources and launch timeline. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Available Data or Tool Concept": "<Internal anonymized dataset, survey plan, public>",
  "Target Publications & Link Audience": "<Trade journals, tech/business press, industry ne>",
  "Commercial Target Pages": "<Money pages on the domain that should receive in>",
  "Production Constraints": "<Available engineering, design, and data-cleaning>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Validate the Hook and Newsworthiness
  - Formulate 3-5 testable hypotheses or calculator outputs that challenge conventional wisdom or quantify a timely industry shift.
  - Check whether similar studies exist and identify a fresher angle, larger sample, or cleaner interactive UX.

### Step 2: Analyze Data and Document Methodology
  - Clean the dataset, calculate statistically sound headline findings (medians, YoY deltas, regional splits), and verify every number.
  - Write a concise Methodology section stating sample size, timeframe, and data definitions.

### Step 3: Build the Linkable Asset Page
  - Lead with the top 3-5 key findings in scannable bullets, followed by clean charts/tables with clear source attribution.
  - Include contextual internal links from the asset to relevant product or pillar pages.

### Step 4: Build a Segmented Journalist and Creator List
  - Identify reporters and newsletter authors who recently covered the exact topic or cited similar data studies.
  - Segment pitches by angle (national trend vs. local/vertical breakdown).

### Step 5: Execute Concise Pitch Outreach and Measure Links
  - Write 120-word pitches leading with the single sharpest data point, link to the study, and offer an exclusive quote or raw chart.
  - Track referring domains, anchor diversity, and downstream ranking lift on internally linked target pages.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Pitch Length Rule: Keep outreach emails <= 150 words; put the headline stat in the subject line or first sentence.
- Methodology Rule: Every data study must state sample size (N), date window, and calculation formula.
- Link Equity Bridge: Include 2-4 natural internal links from the asset to priority commercial or hub pages.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Running a 50-person survey and presenting it as definitive industry-wide fact without noting sample limits.
- [!] Gating the data study behind an email signup form, which kills journalist citations.
- [!] Sending generic mass-blasted pitches to irrelevant beats.

### Verification Checklist
- [ ] Linkable asset concept brief with headline findings, methodology statement, and chart specifications.
- [ ] Page wireframe with internal link bridges to commercial target URLs.
- [ ] Segmented media/newsletter outreach list criteria and 3 personalized pitch templates.
- [ ] Campaign scorecard tracking outreach replies, referring domains earned, and internal-target rank movement.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-digital-pr-linkable-assets.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-digital-pr-linkable-assets` (Windows) or `~/.gemini/config/plugins/seo-digital-pr-linkable-assets` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-digital-pr-linkable-assets/` into `.agents/skills/seo-digital-pr-linkable-assets` or `.claude/skills/seo-digital-pr-linkable-assets`.

### Repository Layout / Cấu trúc tệp
```text
seo-digital-pr-linkable-assets/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-digital-pr-linkable-assets/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
