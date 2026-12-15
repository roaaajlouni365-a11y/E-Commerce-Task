$ErrorActionPreference = 'Stop'
$endpoint = 'https://6b1837b4130972d84bdd260d.mockapi.io/categories'
$rows = @(
  @('Hydrating Face Cream', 'Face Care', 12, 'White', $true, 10, 'Daily moisturizing face cream.'),
  @('Gentle Face Cleanser', 'Face Care', 8, 'Green', $true, 0, 'A gentle daily cleanser for removing dirt and excess oil.'),
  @('Vitamin C Serum', 'Face Care', 16, 'Orange', $true, 15, 'A lightweight facial serum for a brighter-looking complexion.'),
  @('Daily Sunscreen', 'Face Care', 14, 'White', $true, 0, 'A daily facial sunscreen for UV protection.'),
  @('Rose Toner', 'Face Care', 9, 'Pink', $true, 5, 'A refreshing rose water toner.'),
  @('Niacinamide Serum', 'Face Care', 15, 'White', $false, 0, 'A lightweight serum for daily facial care.'),
  @('Clay Face Mask', 'Face Care', 11, 'Green', $true, 20, 'A rinse-off clay mask for oily skin.'),
  @('Lip Balm', 'Face Care', 5, 'Pink', $true, 0, 'A moisturizing balm for dry lips.'),
  @('Eye Cream', 'Face Care', 18, 'Beige', $true, 10, 'A moisturizing cream for the eye area.'),
  @('Micellar Water', 'Face Care', 10, 'Blue', $true, 0, 'A gentle makeup remover and cleanser.'),
  @('Shea Body Lotion', 'Body Care', 13, 'Beige', $true, 10, 'A rich daily body moisturizer with shea butter.'),
  @('Aloe Body Gel', 'Body Care', 9, 'Green', $true, 0, 'A lightweight aloe body gel.'),
  @('Coconut Body Scrub', 'Body Care', 12, 'White', $true, 15, 'A coconut scented exfoliating body scrub.'),
  @('Rose Hand Cream', 'Body Care', 6, 'Pink', $true, 0, 'A softening hand cream with rose scent.'),
  @('Oat Body Wash', 'Body Care', 8, 'Beige', $true, 5, 'A gentle body wash with oat extract.'),
  @('Body Butter', 'Body Care', 16, 'White', $false, 0, 'A thick moisturizing body butter.'),
  @('Lavender Foot Cream', 'Body Care', 7, 'Purple', $true, 10, 'A nourishing foot cream with lavender scent.'),
  @('Daily Body Sunscreen', 'Body Care', 17, 'Orange', $true, 0, 'A sunscreen lotion for exposed skin.'),
  @('Cocoa Hand Balm', 'Body Care', 8, 'Brown', $true, 20, 'A rich cocoa balm for dry hands.'),
  @('Mint Shower Gel', 'Body Care', 7, 'Green', $true, 0, 'A refreshing mint scented shower gel.')
)
$existing = Invoke-RestMethod -Uri $endpoint
foreach ($row in $rows) {
  $image = if ($row[0] -eq 'Hydrating Face Cream') { '/images/cream.jpg' } else { '' }
  $record = @{
    name = $row[0]; category = $row[1]; price = $row[2]; color = $row[3]
    available = $row[4]; discountPercent = $row[5]; description = $row[6]
    type = 'skincare'; image = $image
  }
  $match = $existing | Where-Object { $_.type -eq 'skincare' -and $_.name -eq $row[0] } | Select-Object -First 1
  $body = $record | ConvertTo-Json
  if ($match) {
    $null = Invoke-RestMethod -Uri "$endpoint/$($match.id)" -Method Patch -ContentType 'application/json' -Body $body
  } else {
    $null = Invoke-RestMethod -Uri $endpoint -Method Post -ContentType 'application/json' -Body $body
  }
  Write-Output $row[0]
}
