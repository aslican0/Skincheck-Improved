param([int]$Port = 8091)
$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    $projectPython = Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
    if (-not (Test-Path -LiteralPath $projectPython)) {
        python -m venv .venv
        if ($LASTEXITCODE -ne 0) { throw 'Python environment could not be created.' }
        & $projectPython -m pip install -r requirements.txt
        if ($LASTEXITCODE -ne 0) { throw 'Dependencies could not be installed.' }
    }
    $env:PORT = [string]$Port
    Write-Host "SKINCHECK: http://localhost:$Port"
    & $projectPython -c "import os, server; server.init_db(); server.app.run(host='127.0.0.1', port=int(os.environ['PORT']), debug=False)"
} finally {
    Pop-Location
}
