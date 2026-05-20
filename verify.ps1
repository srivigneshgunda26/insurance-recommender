$html = Get-Content -Path 'index.html' -Raw
$js = Get-Content -Path 'app.js' -Raw

# Match id="something" or id='something'
$htmlIds = [regex]::Matches($html, 'id=["'']([^"'']+)["'']') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
# Match document.getElementById('something') or document.getElementById("something")
$jsIds = [regex]::Matches($js, 'document\.getElementById\(\s*["'']([^"'']+)["'']\s*\)') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique

Write-Host "Parsed $($htmlIds.Count) unique IDs from index.html"
Write-Host "Parsed $($jsIds.Count) unique IDs requested in app.js"

$missing = @()
foreach ($id in $jsIds) {
    if ($id -notin $htmlIds) {
        Write-Host "ERROR: ID '$id' is requested in app.js but does not exist in index.html!" -ForegroundColor Red
        $missing += $id
    }
}

if ($missing.Count -eq 0) {
    Write-Host "SUCCESS: All getElementById targets exist in index.html!" -ForegroundColor Green
} else {
    Write-Host "FAILED: Found $($missing.Count) missing IDs in index.html." -ForegroundColor Red
}
