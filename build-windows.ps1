$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "=== FastCord Windows build ===" -ForegroundColor Cyan

foreach ($command in @("node", "npm", "rustc", "cargo")) {
    if (-not (Get-Command $command -ErrorAction SilentlyContinue)) {
        throw "$command is not installed or is not in PATH. Install the prerequisites from README.md."
    }
}

Write-Host "[1/3] Installing frontend dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) { throw "npm install failed" }

Write-Host "[2/3] Building FastCord and NSIS installer..." -ForegroundColor Yellow
npm run tauri -- build
if ($LASTEXITCODE -ne 0) { throw "Tauri build failed" }

Write-Host "[3/3] Build complete." -ForegroundColor Green
$installer = Join-Path $PSScriptRoot "src-tauri\target\release\bundle\nsis"
if (Test-Path $installer) {
    Get-ChildItem $installer -Filter *.exe | ForEach-Object {
        Write-Host "Installer: $($_.FullName)" -ForegroundColor Green
    }
} else {
    Write-Host "Build finished, but NSIS installer folder was not found. Check the build output above."
}