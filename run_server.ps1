param(
    [string]$BindHost = "127.0.0.1",
    [int]$Port = 5056,
    [switch]$Reload = $true
)

$ErrorActionPreference = "Stop"

$repo = $PSScriptRoot
Set-Location $repo
$venvPython = Join-Path $repo "venv\Scripts\python.exe"

if (Test-Path $venvPython) {
    $python = $venvPython
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    $python = "py"
} else {
    Write-Host "Could not find venv Python at: $venvPython" -ForegroundColor Red
    Write-Host "Also could not find the Python launcher 'py' on PATH." -ForegroundColor Red
    Write-Host "Fix options:" -ForegroundColor Yellow
    Write-Host "  1) Create venv: python -m venv venv" -ForegroundColor Yellow
    Write-Host "  2) Install Python from python.org and ensure it's added to PATH" -ForegroundColor Yellow
    exit 1
}

$reloadArg = @()
if ($Reload) { $reloadArg = @("--reload") }

Write-Host "Starting API on http://$Host`:$Port" -ForegroundColor Cyan
Write-Host "Starting API on http://$BindHost`:$Port" -ForegroundColor Cyan
& $python -m uvicorn ml.src.server:app --host $BindHost --port $Port @reloadArg
