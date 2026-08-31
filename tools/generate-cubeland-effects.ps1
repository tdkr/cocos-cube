$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$legacyPath = Join-Path $PSScriptRoot 'legacy-toon.effect'
$outDir = Join-Path $root 'assets/first-game/effects'

$legacy = Get-Content $legacyPath -Raw
$splitIndex = $legacy.IndexOf('CCProgram shared-ubos')
if ($splitIndex -lt 0) {
    throw 'legacy-toon.effect 缺少 CCProgram 段'
}
$shaderBody = $legacy.Substring($splitIndex)

$props = @'
        tilingOffset:   { value: [1.0, 1.0, 0.0, 0.0] }
        colorScale:     { value: [1.0, 1.0, 1.0], target: colorScaleAndCutoff.xyz }
        alphaThreshold: { value: 0.5, target: colorScaleAndCutoff.w }
        shadowCover:    { value: 0.5, target: miscParams.x }
        emissiveScale:  { value: [1.0, 1.0, 1.0], target: emissiveScaleAndStrenth.xyz }
        mainColor:      { value: [1.0, 1.0, 1.0, 1.0], target: baseColor, linear: true }
        baseColor:      { value: [1.0, 1.0, 1.0, 1.0], linear: true }
        highlightColor: { value: [0.87, 0.87, 0.87, 1.0], target: shadeColor1, linear: true }
        shadowColor:    { value: [0.32, 0.32, 0.32, 1.0], target: shadeColor2, linear: true }
        specularColor:  { value: [0.5, 0.5, 0.5, 0.58], target: specular, linear: true }
        specularSize:   { value: 0.58, target: miscParams.z }
        specularPower:  { value: 20.0, target: emissive.w } # 原 shader 参数，兼容层未使用，占位避免 setProperty 报错
        specularIntensity: { value: 1.0, target: miscParams.w }
        rampThreshold:  { value: 0.75, target: shadeParams.x }
        rampSmoothing:  { value: 0.35, target: shadeParams.y }
        shadeStep:      { value: 0.5, target: shadeParams.z }
        shadeFeather:   { value: 0.001, target: shadeParams.w }
        normalStrength: { value: 1.0, target: emissiveScaleAndStrenth.w }
        emissive:       { value: [0.0, 0.0, 0.0, 1.0], linear: true }
        emissionColor:  { value: [0.0, 0.0, 0.0, 1.0], target: emissive, linear: true }
        normalMap:      { value: normal }
        baseTexture:    { value: white, target: baseColorMap }
        mainTexture:    { value: white, target: baseColorMap }
        shadeMap1:      { value: white }
        shadeMap2:      { value: white }
        specularMap:    { value: white }
        emissiveMap:    { value: grey }
'@

function New-ToonPass {
    param([string]$Name = 'opaque')
    return @"
  - name: $Name
    passes:
    - vert: toon-vs:vert
      frag: toon-fs:frag
      embeddedMacros: { USE_NORMAL_MAP: true, USE_BASE_COLOR_MAP: true }
      properties: &props
$props
"@
}

function Build-ToonEffect {
    param(
        [string[]]$TechniqueNames = @('opaque')
    )
    $techniques = ($TechniqueNames | ForEach-Object { New-ToonPass $_ }) -join "`n"
    $header = @"
// CubeLand 兼容层：基于引擎 legacy/toon，映射 GameApp 材质参数名
CCEffect %{
  techniques:
$techniques
}%
"@
    return $header + "`n" + $shaderBody
}

function Build-OutlineEffect {
    return @'
// CubeLand 描边兼容层
CCEffect %{
  techniques:
  - passes:
    - vert: legacy/main-functions/outline-vs:vert
      frag: legacy/main-functions/outline-fs:frag
      rasterizerState:
        cullMode: front
      depthStencilState:
        depthFunc: less_equal
        depthTest: true
        depthWrite: true
      properties:
        outlineColor: { value: [0.5, 0.5, 0.5, 1.0], target: baseColor, linear: true }
        outlineWidth: { value: 1.0, target: outlineParams.x }
        baseColorMap: { value: grey }
}%
'@
}

$map = @{
    'voxel.effect'            = { Build-ToonEffect @('opaque') }
    'wall.effect'             = { Build-ToonEffect @('opaque') }
    'large-cube.effect'       = { Build-ToonEffect @('opaque') }
    'ice-shell.effect'        = { Build-ToonEffect @('opaque') }
    'shrinking-cover.effect'  = { Build-ToonEffect @('opaque') }
    'blaster.effect'          = { Build-ToonEffect @('opaque', 'hidden') }
    'golden.effect'           = { Build-ToonEffect @('opaque', 'hidden') }
    'mechanic.effect'         = { Build-ToonEffect @('opaque', 'double-sided', 'transparent', 'render-above') }
    'cubeland-toon-base.effect' = { Build-ToonEffect @('opaque', 'hidden') }
    'blaster-outline.effect'  = { Build-OutlineEffect }
    'cubeland-outline-base.effect' = { Build-OutlineEffect }
}

foreach ($entry in $map.GetEnumerator()) {
    $target = Join-Path $outDir $entry.Key
    $content = & $entry.Value
    Set-Content -Path $target -Value $content -Encoding UTF8NoBOM
    Write-Host "Wrote $target"
}

Write-Host 'Done.'
