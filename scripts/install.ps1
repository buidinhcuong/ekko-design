# Install (or update) the Ekko design skills for AI coding agents on Windows.
#
#   & ([scriptblock]::Create((irm https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/scripts/install.ps1))) codex
#   .\scripts\install.ps1 gemini cursor        # from a checkout of this repo
#   .\scripts\install.ps1 -Uninstall codex
#
# Agents: codex (~\.agents\skills), gemini (~\.gemini\skills), cursor (~\.cursor\skills),
#         copilot (~\.copilot\skills), claude (~\.claude\skills), project (.\.agents\skills), all.
# Running it again updates the skills. Only the ekko-* skill folders are replaced.
param(
  [switch]$Uninstall,
  [Parameter(ValueFromRemainingArguments = $true)][string[]]$Agents
)
$ErrorActionPreference = 'Stop'
$Repo = 'buidinhcuong/ekko-design'
$Ref = if ($env:EKKO_REF) { $env:EKKO_REF } else { 'main' }
$SkillNames = 'ekko-design', 'ekko-design-system', 'ekko-slide', 'ekko-social-post', 'ekko-app-mockup', 'ekko-motion', 'ekko-ux-writing'

if (-not $Agents -or $Agents.Count -eq 0) {
  Write-Host 'Usage: install.ps1 [-Uninstall] <codex|gemini|cursor|copilot|claude|project|all> ...'; exit 1
}
$list = @()
foreach ($a in $Agents) {
  switch ($a) {
    'all' { $list += 'codex', 'gemini', 'cursor', 'copilot' }
    { $_ -in 'codex', 'gemini', 'cursor', 'copilot', 'claude', 'project' } { $list += $a }
    default { Write-Error "Unknown agent: $a" }
  }
}

function Get-TargetDir($agent) {
  switch ($agent) {
    'codex'   { Join-Path $HOME '.agents\skills' }
    'gemini'  { Join-Path $HOME '.gemini\skills' }
    'cursor'  { Join-Path $HOME '.cursor\skills' }
    'copilot' { Join-Path $HOME '.copilot\skills' }
    'claude'  { Join-Path $HOME '.claude\skills' }
    'project' { Join-Path (Get-Location) '.agents\skills' }
  }
}

$src = $null; $tmp = $null
$local = if ($PSScriptRoot) { Join-Path $PSScriptRoot '..\plugins\ekko-design\skills' } else { $null }
if ($local -and (Test-Path (Join-Path $local 'ekko-design-system'))) {
  $src = (Resolve-Path $local).Path
} elseif (-not $Uninstall) {
  $tmp = Join-Path ([IO.Path]::GetTempPath()) ("ekko-design-" + [guid]::NewGuid())
  New-Item -ItemType Directory -Path $tmp | Out-Null
  Write-Host "Downloading $Repo ($Ref)..."
  $zip = Join-Path $tmp 'repo.zip'
  Invoke-WebRequest -UseBasicParsing "https://codeload.github.com/$Repo/zip/$Ref" -OutFile $zip
  Expand-Archive -Path $zip -DestinationPath $tmp
  $root = Get-ChildItem $tmp -Directory | Select-Object -First 1
  $src = Join-Path $root.FullName 'plugins\ekko-design\skills'
}

try {
  foreach ($agent in $list) {
    $dest = Get-TargetDir $agent
    if ($Uninstall) {
      foreach ($n in $SkillNames) { $p = Join-Path $dest $n; if (Test-Path $p) { Remove-Item -Recurse -Force $p } }
      Write-Host "Removed Ekko skills from $dest"; continue
    }
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    foreach ($skill in Get-ChildItem $src -Directory) {
      if (-not (Test-Path (Join-Path $skill.FullName 'SKILL.md'))) { continue }
      $to = Join-Path $dest $skill.Name
      if (Test-Path $to) { Remove-Item -Recurse -Force $to }
      Copy-Item -Recurse $skill.FullName $to
    }
    Write-Host "$agent : Ekko skills installed in $dest"
  }
} finally {
  if ($tmp) { Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue }
}

if (-not $Uninstall) {
  Write-Host ''
  Write-Host 'Done. Restart the agent (or start a new chat) so it picks up the skills.'
  Write-Host 'Codex: type $ekko-design + your request. Others: just ask, e.g. "Lam pitch deck 10 slide cho Ekko".'
  Write-Host 'To update later, run the same command again.'
}
