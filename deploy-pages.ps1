param(
  [switch]$NoBump,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$DistDir = Join-Path $RootDir 'pages-dist'
$Wrangler = Join-Path $RootDir 'worker\node_modules\.bin\wrangler.cmd'

if (-not (Test-Path $Wrangler)) {
  throw "Khong tim thay Wrangler CLI tai $Wrangler. Hay chay 'npm install' trong worker/."
}

$SwPath = Join-Path $RootDir 'sw.js'
$IndexPath = Join-Path $RootDir 'index.html'
$SwContent = [System.IO.File]::ReadAllText($SwPath, [System.Text.UTF8Encoding]::new($false))
$IndexContent = [System.IO.File]::ReadAllText($IndexPath, [System.Text.UTF8Encoding]::new($false))

if ($SwContent -match "CACHE_NAME\s*=\s*'hsk-hub-shell-v(\d+)'") {
  $CurVer = [int]$Matches[1]
} else {
  throw 'Khong doc duoc CACHE_NAME trong sw.js'
}

if (-not $NoBump) {
  $FrontendTargets = @(
    '_headers', 'index.html', 'style.css', 'app.js', 'sw.js', 'manifest.webmanifest',
    'assets', 'core', 'icons', 'modules', 'services', 'data'
  )
  $Changed = & git -C $RootDir status --porcelain -- @FrontendTargets 2>$null
  if ($Changed) {
    $NextVer = $CurVer + 1
    Write-Host "Phat hien thay doi frontend -> tu dong tang cache v$CurVer -> v$NextVer" -ForegroundColor Cyan
    $SwUpdated = $SwContent -replace "hsk-hub-shell-v$CurVer", "hsk-hub-shell-v$NextVer"
    $SwUpdated = $SwUpdated -replace "\?v=$CurVer'", "?v=$NextVer'"
    $IndexUpdated = $IndexContent -replace "\?v=$CurVer`"", "?v=$NextVer`""
    $Utf8NoBom = [System.Text.UTF8Encoding]::new($false)
    [System.IO.File]::WriteAllText($SwPath, $SwUpdated, $Utf8NoBom)
    [System.IO.File]::WriteAllText($IndexPath, $IndexUpdated, $Utf8NoBom)
    $CurVer = $NextVer
  } else {
    Write-Host "Khong co thay doi frontend chua commit -> giu nguyen v$CurVer" -ForegroundColor DarkGray
  }
}

try {
  if (Test-Path $DistDir) {
    Remove-Item $DistDir -Recurse -Force
  }
  New-Item -ItemType Directory -Path $DistDir -Force | Out-Null

  $RootFiles = @('_headers', 'index.html', 'style.css', 'app.js', 'sw.js', 'manifest.webmanifest')
  foreach ($f in $RootFiles) {
    $srcFile = Join-Path $RootDir $f
    if (Test-Path $srcFile) {
      Copy-Item $srcFile -Destination $DistDir -Force
    }
  }

  $FrontDirs = @('assets', 'core', 'icons', 'modules', 'services', 'data')
  foreach ($d in $FrontDirs) {
    $srcSub = Join-Path $RootDir $d
    if (Test-Path $srcSub) {
      Copy-Item $srcSub -Destination $DistDir -Recurse -Force
    }
  }

  # Loai tru tuyet doi nguon tho, stage R2 va file .bak khoi goi Pages
  foreach ($excludeRel in @('data\sources', 'assets\audio\r2-stage')) {
    $exPath = Join-Path $DistDir $excludeRel
    if (Test-Path $exPath) {
      Remove-Item $exPath -Recurse -Force
    }
  }
  Get-ChildItem $DistDir -Recurse -Filter '*.bak' -File | Remove-Item -Force

  $Files = Get-ChildItem $DistDir -Recurse -File
  if ($Files.Count -ge 20000) {
    throw "Vuot gioi han 20.000 tep cua Cloudflare Pages ($($Files.Count) tep)."
  }
  $AudioMp3Count = ($Files | Where-Object { $_.FullName -like '*\assets\audio\*' -and $_.Extension -eq '.mp3' }).Count
  $TotalMb = [math]::Round((($Files | Measure-Object -Property Length -Sum).Sum / 1MB), 2)
  Write-Host "Da dong goi $DistDir ($($Files.Count) tep, trong do $AudioMp3Count MP3 audio, $TotalMb MB, shell v$CurVer)" -ForegroundColor Green

  if ($DryRun) {
    Write-Host 'Che do -DryRun: bo qua buoc upload len Cloudflare Pages.' -ForegroundColor Yellow
  } else {
    & $Wrangler pages deploy $DistDir --project-name=hsk-learning-hub --branch=main --commit-dirty=true
    if ($LASTEXITCODE -ne 0) {
      exit $LASTEXITCODE
    }
  }
} finally {
  if (Test-Path $DistDir) {
    Remove-Item $DistDir -Recurse -Force
    Write-Host "Da don thu muc tam $DistDir" -ForegroundColor DarkGray
  }
}
