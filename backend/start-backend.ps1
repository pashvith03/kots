<#
start-backend.ps1
PowerShell helper to start the backend reliably using the project's venv.
Usage:
  .\start-backend.ps1            # start backend normally
  .\start-backend.ps1 -Seed     # run seed/fix_passwords before starting

This script will:
 - load environment variables from a local .env file if present
 - ensure required env vars have reasonable defaults for development
 - use the venv python at `myenv\Scripts\python.exe` to run the backend
 - optionally run `fix_passwords.py` to seed known test users
#>
[CmdletBinding()]
param(
    [switch]$Seed
)

$scriptDir = Split-Path -Parent $PSCommandPath
Set-Location $scriptDir

# Load .env if present (simple key=value parser)
$envFile = Join-Path $scriptDir ".env"
if (Test-Path $envFile) {
    Write-Host "Loading environment variables from .env"
    Get-Content $envFile | ForEach-Object {
        if ($_ -and -not ($_ -like "#*")) {
            $parts = $_ -split '='; if ($parts.Count -ge 2) {
                $name = $parts[0].Trim(); $value = ($parts[1..($parts.Count-1)] -join '=').Trim();
                if ($name -ne '') { $env:$name = $value }
            }
        }
    }
}

# Provide safe defaults for development if not already set
if (-not $env:DATABASE_URL) {
    $env:DATABASE_URL = 'postgresql://postgres:admin@localhost:5432/dbname'
    Write-Host "DATABASE_URL not set. Using default development value."
}
if (-not $env:SECRET_KEY) {
    $env:SECRET_KEY = 'maxx'
    Write-Host "SECRET_KEY not set. Using default development value."
}

$pythonPath = Join-Path $scriptDir "myenv\Scripts\python.exe"
if (-not (Test-Path $pythonPath)) {
    Write-Warning "Virtualenv python not found at $pythonPath. Make sure you've created the venv at 'myenv'."
    Write-Host "To create venv: `python -m venv myenv` then `myenv\Scripts\pip.exe install -r requirements.txt`"
    exit 1
}

Write-Host "Using python: $pythonPath"
& $pythonPath -V

if ($Seed.IsPresent) {
    if (Test-Path (Join-Path $scriptDir 'fix_passwords.py')) {
        Write-Host "Seeding test users (running fix_passwords.py)"
        & $pythonPath fix_passwords.py
    } else {
        Write-Warning "fix_passwords.py not found; skipping seed step."
    }
}

Write-Host "Creating database tables (if missing) and starting backend..."
& $pythonPath -c "from databaseconfig import DatabaseConfig; print('DB URI:', DatabaseConfig.SQLALCHEMY_DATABASE_URI)"
# Start the app
& $pythonPath main.py
