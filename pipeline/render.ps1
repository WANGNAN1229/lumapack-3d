param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("serum_bottle", "supplement_jar", "beverage_can")]
    [string]$Template,

    [Parameter(Mandatory=$true)]
    [string]$Label,

    [string]$Name = "client_product",
    [int]$Res = 1600,
    [int]$Samples = 128,
    [switch]$ExportGlb,
    [switch]$WhiteShot,
    [switch]$DetailShot,
    [switch]$Turntable,
    [switch]$SaveBlend
)

$BlenderBin = if ($env:GEMCAD_BLENDER_BIN) { $env:GEMCAD_BLENDER_BIN } else { "D:\blender.exe" }
$Root = Split-Path -Parent $PSScriptRoot
$ScriptPath = Join-Path $PSScriptRoot "render_product.py"
$OutDir = Join-Path $Root "outputs"

$blArgs = @(
    "-b", "--factory-startup",
    "-P", $ScriptPath,
    "--",
    "--template", $Template,
    "--label", (Resolve-Path $Label).Path,
    "--name", $Name,
    "--out", $OutDir,
    "--res", $Res,
    "--samples", $Samples
)

if ($ExportGlb)  { $blArgs += "--export-glb" }
if ($WhiteShot)  { $blArgs += "--white-shot" }
if ($DetailShot) { $blArgs += "--detail-shot" }
if ($Turntable)  { $blArgs += "--turntable" }
if ($SaveBlend)  { $blArgs += "--save-blend" }

Write-Host "[LumaPack 3D] Rendering '$Name' ($Template) on RTX 5090 OptiX..." -ForegroundColor Cyan
& $BlenderBin @blArgs
if ($LASTEXITCODE -ne 0) {
    throw "Blender render failed with exit code $LASTEXITCODE"
}
Write-Host "[LumaPack 3D] Done! Outputs saved to $OutDir" -ForegroundColor Green
