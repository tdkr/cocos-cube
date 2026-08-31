# 从 CDN 同步关卡配置到 assets/resources/config
param(
    [int]$StartLevel = 1,
    [int]$EndLevel = 800,
    [switch]$SkipThumbnails,
    [switch]$SkipLevels
)

$ErrorActionPreference = 'Stop'
$root = Resolve-Path (Join-Path $PSScriptRoot '..')

$baseUrl = 'https://minigame-cdn.forestgame.cn/cubeland/level_online'
$configRoot = Join-Path $root 'assets/resources/config'
$levelsDir = Join-Path $configRoot 'levels'
$thumbsDir = Join-Path $configRoot 'level-thumbnails'
$manifestPath = Join-Path $configRoot 'levels.md5.json'
$sharePath = Join-Path $configRoot 'share.jpg'

New-Item -ItemType Directory -Force -Path $levelsDir, $thumbsDir | Out-Null

Write-Host "Downloading manifest..."
Invoke-WebRequest -Uri "$baseUrl/levels.md5.json" -OutFile $manifestPath -UseBasicParsing

Write-Host "Downloading share image..."
Invoke-WebRequest -Uri 'https://minigame-cdn.forestgame.cn/cubeland/share.jpg' -OutFile $sharePath -UseBasicParsing

function Download-Batch {
    param(
        [string[]]$Urls,
        [string[]]$OutPaths
    )
    $total = $Urls.Count
    for ($i = 0; $i -lt $total; $i++) {
        if (-not (Test-Path $OutPaths[$i])) {
            try {
                Invoke-WebRequest -Uri $Urls[$i] -OutFile $OutPaths[$i] -UseBasicParsing
            } catch {
                Write-Warning "Failed: $($Urls[$i]) - $_"
            }
        }
        if (($i + 1) % 50 -eq 0 -or ($i + 1) -eq $total) {
            Write-Host "  progress: $($i + 1) / $total"
        }
    }
}

if (-not $SkipLevels) {
    Write-Host "Downloading levels $StartLevel..$EndLevel..."
    $levelUrls = @()
    $levelOuts = @()
    for ($i = $StartLevel; $i -le $EndLevel; $i++) {
        $name = 'level-{0:D3}.json' -f $i
        $levelUrls += "$baseUrl/$name"
        $levelOuts += (Join-Path $levelsDir $name)
    }
    Download-Batch -Urls $levelUrls -OutPaths $levelOuts
}

if (-not $SkipThumbnails) {
    Write-Host "Downloading thumbnails $StartLevel..$EndLevel..."
    $thumbUrls = @()
    $thumbOuts = @()
    for ($i = $StartLevel; $i -le $EndLevel; $i++) {
        $name = 'level-{0:D3}.jpg' -f $i
        $thumbUrls += "$baseUrl/$name"
        $thumbOuts += (Join-Path $thumbsDir $name)
    }
    Download-Batch -Urls $thumbUrls -OutPaths $thumbOuts
}

Write-Host "Local config sync complete: $configRoot"
