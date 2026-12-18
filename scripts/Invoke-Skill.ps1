<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-digital-pr-linkable-assets.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-digital-pr-linkable-assets'
)

$ErrorActionPreference = 'Stop'
$SkillId = '311'
$SkillSlug = 'seo-digital-pr-linkable-assets'
$RepoUrl = 'https://github.com/vbc-official/seo-digital-pr-linkable-assets.git'

$RequiredInputs = @(
    @{ Field = 'Available Data or Tool Concept'; Detail = 'Internal anonymized dataset, survey plan, public API combination, or interactive calculator idea.' },
    @{ Field = 'Target Publications & Link Audience'; Detail = 'Trade journals, tech/business press, industry newsletters, and resource-page curators.' },
    @{ Field = 'Commercial Target Pages'; Detail = 'Money pages on the domain that should receive internal link equity from the asset.' },
    @{ Field = 'Production Constraints'; Detail = 'Available engineering, design, and data-cleaning resources and launch timeline.' }
)
$Checklist = @(
    'Linkable asset concept brief with headline findings, methodology statement, and chart specifications.',
    'Page wireframe with internal link bridges to commercial target URLs.',
    'Segmented media/newsletter outreach list criteria and 3 personalized pitch templates.',
    'Campaign scorecard tracking outreach replies, referring domains earned, and internal-target rank movement.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Creating Original Data Studies and Tools That Earn Editorial Links'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
