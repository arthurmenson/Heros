$token = [Environment]::GetEnvironmentVariable('STRAPI_API_TOKEN', 'User')
$headers = @{ Authorization = "Bearer $token" }
$base = "https://honorable-action-cc81d924ff.strapiapp.com"

$blocks = @(
  "block.wlv4-hero",
  "block.wlv-4-payment-info",
  "block.bmi",
  "block.wlv2-glp1-benefits",
  "block.wlv-4-map",
  "block.wlv-4-how-it-works",
  "block.medical-team",
  "block.faqs",
  "block.customer-says",
  "block.wlv-4-banner-cta",
  "block.zepbound-section",
  "block.wlv4-bmi"
)

foreach ($b in $blocks) {
  Write-Output ""
  Write-Output ("=== " + $b + " ===")
  try {
    $r = Invoke-RestMethod -Uri "$base/api/content-type-builder/components/$b" -Headers $headers -ErrorAction Stop
    $r.data.schema.attributes.PSObject.Properties | ForEach-Object {
      $attr = $_.Value
      $type = if ($attr.type -eq "component") { "component(" + $attr.component + ", repeatable=" + $attr.repeatable + ")" }
              elseif ($attr.type -eq "dynamiczone") { "dynamiczone" }
              elseif ($attr.type -eq "media") { "media" }
              else { $attr.type }
      Write-Output ("  " + $_.Name + ": " + $type)
    }
  } catch {
    Write-Output ("  FAIL: " + $_.Exception.Message)
  }
}
