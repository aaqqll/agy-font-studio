param([Parameter(ValueFromRemainingArguments=$true)][string[]]$Arguments)
$ErrorActionPreference='Stop'
$node=(Get-Command node -CommandType Application -ErrorAction Stop).Source
& $node (Join-Path $PSScriptRoot 'scripts/uninstall.mjs') @Arguments
exit $LASTEXITCODE
