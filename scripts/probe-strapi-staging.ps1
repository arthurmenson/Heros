$token = [Environment]::GetEnvironmentVariable('STRAPI_API_TOKEN', 'User')
$headers = @{ Authorization = "Bearer $token" }

# Common Strapi Cloud staging URL patterns
$candidates = @(
  "https://staging.honorable-action-cc81d924ff.strapiapp.com",
  "https://honorable-action-cc81d924ff-staging.strapiapp.com",
  "https://staging-honorable-action-cc81d924ff.strapiapp.com",
  "https://honorable-action-cc81d924ff.staging.strapiapp.com",
  "https://strapi-staging.heroshealth.com",
  "https://staging-strapi.heroshealth.com",
  "https://strapi.staging.heroshealth.com"
)

Write-Output "=== Probing for Strapi staging ==="
$found = $false
foreach ($c in $candidates) {
  try {
    $r = Invoke-WebRequest -Uri "$c/api/weight-loss" -Headers $headers -Method GET -ErrorAction Stop -MaximumRedirection 0 -SkipHttpErrorCheck
    if ($r.StatusCode -lt 500) {
      Write-Output ("FOUND: " + $c + " (status " + $r.StatusCode + ")")
      $found = $true
    }
  } catch {
    # silent — most candidates won't exist
  }
}

if (-not $found) {
  Write-Output ""
  Write-Output "No staging found at common URL patterns."
  Write-Output "Production Strapi (only known): https://honorable-action-cc81d924ff.strapiapp.com"
  Write-Output ""
  Write-Output "Next step: create Strapi staging environment in Strapi Cloud."
  Write-Output "See scripts/strapi-schemas/wlv5/STAGING_SETUP.md"
}
