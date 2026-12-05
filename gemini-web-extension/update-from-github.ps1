$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path (Join-Path $repoRoot '.git'))) {
  throw 'This folder is not a git clone. Clone https://github.com/aaqqll/agy-font-studio.git first, or install the Userscript for automatic cloud updates.'
}
Write-Output 'Pulling latest updates from GitHub (origin/main)...'
git -C $repoRoot pull --ff-only origin main
if ($LASTEXITCODE -ne 0) { throw "git pull failed with exit code $LASTEXITCODE" }
Write-Output 'Updated! Now open chrome://extensions/ and click the Reload button on Gemini Font Studio.'
