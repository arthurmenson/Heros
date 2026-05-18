$token = [Environment]::GetEnvironmentVariable('STRAPI_API_TOKEN', 'User')
$headers = @{ Authorization = "Bearer $token" }
$base = "https://honorable-action-cc81d924ff.strapiapp.com"

Write-Output "=== Strapi v4 schema inspection ==="

# Get the full content-type schema for weight-loss-v4
try {
  $r = Invoke-RestMethod -Uri "$base/api/content-type-builder/content-types/api::weight-loss-v4.weight-loss-v4" -Headers $headers -ErrorAction Stop
  Write-Output ($r | ConvertTo-Json -Depth 10)
} catch {
  Write-Output ("FAIL: " + $_.Exception.Message)
}

Write-Output ""
Write-Output "=== Listing all components used ==="
try {
  $c = Invoke-RestMethod -Uri "$base/api/content-type-builder/components" -Headers $headers -ErrorAction Stop
  $c.data | ForEach-Object { Write-Output ("  - " + $_.uid) } | Select-Object -First 60
} catch {
  Write-Output ("FAIL: " + $_.Exception.Message)
}
