<#
.SYNOPSIS
  Batch convert raw generated character videos into web-ready 360x640 24fps MP4s in assets/.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File c:\axiao\foryy\tools\convert_videos.ps1
#>

param(
  [string]$InputDir  = "c:\axiao\foryy\raw_videos",
  [string]$OutputDir = "c:\axiao\foryy\assets"
)

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Error "找不到 ffmpeg。請先安裝 ffmpeg（例如 winget install Gyan.FFmpeg）後再執行。"
  exit 1
}

New-Item -ItemType Directory -Force -Path $InputDir  | Out-Null
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

$files = Get-ChildItem -Path $InputDir -File | Where-Object { $_.Extension -match '^\.(mp4|mov|webm|mkv)$' }
if (-not $files.Count) {
  Write-Host "資料夾 $InputDir 內目前沒有影片檔。請將原始生成影片命名為例如 pet-idle.mp4 放入後再執行。"
  exit 0
}

foreach ($f in $files) {
  $baseName = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
  $outFile  = Join-Path $OutputDir ($baseName + ".mp4")
  $isSleep  = $baseName -like "*-sleep"

  # Preserve pure green (#00FF00) or pure blue (#0000FF) for padding if source aspect differs slightly
  $padColor = if ($baseName -like "mint-*") { "0x0000FF" } else { "0x00FF00" }
  $vf = "fps=24,scale=360:640:force_original_aspect_ratio=decrease,pad=360:640:(ow-iw)/2:(oh-ih)/2:color=$padColor"

  $argsList = @(
    "-y",
    "-i", $f.FullName,
    "-an",
    "-vf", $vf,
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-crf", "20",
    "-preset", "medium",
    "-movflags", "+faststart"
  )

  if ($isSleep) {
    # Sleep clip: 48 frames at 24fps (2 seconds)
    $argsList += @("-frames:v", "48")
  }

  $argsList += $outFile

  Write-Host "Converting $($f.Name) -> $outFile ..."
  & ffmpeg @argsList
  if ($LASTEXITCODE -ne 0) {
    Write-Warning "Failed to convert $($f.Name)"
  }
}

Write-Host "完成！請重新整理 index.html 即可自動載入 WebGL 去背動畫。"
