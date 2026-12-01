param([Parameter(ValueFromRemainingArguments=$true)][string[]]$Arguments)
$ErrorActionPreference='Stop'
$candidates=@()
$node=Get-Command node -CommandType Application -ErrorAction SilentlyContinue
if($node){$candidates+=$node.Source}
$appData=[Environment]::GetFolderPath('ApplicationData')
$candidates+=(Join-Path $appData 'Antigravity/bin/agy-node.cmd')
$runtime=$null
foreach($candidate in $candidates){
  if(-not(Test-Path -LiteralPath $candidate)){continue}
  $ok=& $candidate -p "Number(process.versions.node.split('.')[0])>22||(Number(process.versions.node.split('.')[0])===22&&Number(process.versions.node.split('.')[1])>=13)" 2>$null
  if($LASTEXITCODE -eq 0 -and "$ok".Trim() -eq 'true'){$runtime=$candidate;break}
}
if(-not $runtime){throw 'Node.js 22.13+ not found. Please start Antigravity or install Node.js.'}
& $runtime (Join-Path $PSScriptRoot 'scripts/install.mjs') @Arguments
exit $LASTEXITCODE
