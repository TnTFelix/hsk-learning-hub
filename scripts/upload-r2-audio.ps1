$ErrorActionPreference = 'Stop'
$RootDir = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$WorkerDir = Join-Path $RootDir 'worker'
$Wrangler = Join-Path $WorkerDir 'node_modules\.bin\wrangler.cmd'
$StageDir = Join-Path $RootDir 'assets\audio\r2-stage'
$WranglerToml = Join-Path $WorkerDir 'wrangler.toml'

if (-not (Test-Path $StageDir)) {
  throw "Chua co thu muc audio $StageDir. Hay chay 'python scripts\generate-hsk1-audio.py' truoc."
}

Set-Location $WorkerDir
Write-Host '1. Kiem tra bucket Cloudflare R2...' -ForegroundColor Cyan
$BucketsOut = & $Wrangler r2 bucket list 2>&1
if ($LASTEXITCODE -ne 0) {
  Write-Host ($BucketsOut -join "`n") -ForegroundColor Red
  throw 'Hay bat R2 trong Cloudflare Dashboard (Storage & Databases -> R2 Object Storage -> Enable R2) roi chay lai script nay.'
}

if (-not (($BucketsOut -join "`n") -match 'hsk-hub-audio')) {
  Write-Host '2. Tao R2 bucket hsk-hub-audio...' -ForegroundColor Cyan
  & $Wrangler r2 bucket create hsk-hub-audio
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

$Files = Get-ChildItem $StageDir -Recurse -Filter '*.mp3' -File
Write-Host "3. Dang upload $($Files.Count) tep MP3 len R2 bucket hsk-hub-audio..." -ForegroundColor Cyan
$Idx = 0
foreach ($f in $Files) {
  $Idx++
  $RelKey = $f.FullName.Substring($StageDir.Length + 1).Replace('\', '/')
  if ($Idx % 50 -eq 1 -or $Idx -eq $Files.Count) {
    Write-Host "   [$Idx/$($Files.Count)] $RelKey"
  }
  & $Wrangler r2 object put "hsk-hub-audio/$RelKey" --file $f.FullName --content-type "audio/mpeg" --cache-control "public, max-age=31536000, immutable" --remote | Out-Null
  if ($LASTEXITCODE -ne 0) {
    throw "Upload that bai tai $RelKey"
  }
}

Write-Host '4. Kich hoat binding AUDIO_BUCKET trong worker/wrangler.toml va deploy Worker...' -ForegroundColor Cyan
$TomlText = [System.IO.File]::ReadAllText($WranglerToml, [System.Text.UTF8Encoding]::new($false))
$TomlText = $TomlText -replace '#\s*\[\[r2_buckets\]\]', '[[r2_buckets]]'
$TomlText = $TomlText -replace '#\s*binding\s*=\s*"AUDIO_BUCKET"', 'binding = "AUDIO_BUCKET"'
$TomlText = $TomlText -replace '#\s*bucket_name\s*=\s*"hsk-hub-audio"', 'bucket_name = "hsk-hub-audio"'
[System.IO.File]::WriteAllText($WranglerToml, $TomlText, [System.Text.UTF8Encoding]::new($false))

& $Wrangler deploy
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host 'Hoan tat! Audio HSK 1 da san sang phat tu R2 qua /audio/*.' -ForegroundColor Green
