param(
  [string]$Base = $env:STRAPI_BASE_URL,
  [string]$Token = $env:STRAPI_API_TOKEN,
  [string]$Env = "auto"
)

if (-not $Base) {
  $Base = [Environment]::GetEnvironmentVariable('STRAPI_BASE_URL', 'User')
}
if (-not $Base) {
  $Base = "https://honorable-action-cc81d924ff.strapiapp.com"
  Write-Output "INFO: Using default production base. Pass -Base for staging."
}

if (-not $Token) {
  $Token = [Environment]::GetEnvironmentVariable('STRAPI_API_TOKEN', 'User')
}
if (-not $Token) {
  Write-Output "FAIL: STRAPI_API_TOKEN not set (env, User env, or -Token param)"
  exit 1
}

$headers = @{ Authorization = "Bearer $Token" }

Write-Output "=== Probing Strapi at $Base ==="
Write-Output ""

# 1. Probe content types matching weight-loss
try {
  $types = Invoke-RestMethod -Uri "$Base/api/content-type-builder/content-types" -Headers $headers -ErrorAction Stop
  $wlv = $types.data | Where-Object { $_.uid -like "*weight-loss*" }
  if ($wlv) {
    Write-Output "Content types matching 'weight-loss':"
    $wlv | ForEach-Object { Write-Output ("  - " + $_.uid) }
  } else {
    Write-Output "No content types matching 'weight-loss' found"
  }
} catch {
  Write-Output ("content-type-builder API: " + $_.Exception.Message)
}

# 2. Direct fetch /api/weight-loss-v5
Write-Output ""
Write-Output "--- /api/weight-loss-v5 ---"
try {
  $r = Invoke-RestMethod -Uri "$Base/api/weight-loss-v5" -Headers $headers -ErrorAction Stop
  Write-Output "Status: 200 — Single Type EXISTS"
  $count = ($r.data.blocks | Measure-Object).Count
  Write-Output "Blocks in current content: $count"
} catch {
  $status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { "unknown" }
  Write-Output ("Status: $status — single type NOT yet deployed")
}
