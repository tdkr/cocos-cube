const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const legacyPath = path.join(__dirname, 'legacy-toon.effect');
const outDir = path.join(root, 'assets/first-game/effects');

const legacy = fs.readFileSync(legacyPath, 'utf8');
const splitIndex = legacy.indexOf('CCProgram shared-ubos');
if (splitIndex < 0) {
  throw new Error('legacy-toon.effect missing CCProgram section');
}
const shaderBody = legacy.slice(splitIndex);

// colorScale / shadowCover / emissiveScale 必须保留：
// 没有 property 覆盖的 UBO 成员会被引擎零填充，着色器里 baseColor 要乘 colorScaleAndCutoff，
// 漏掉就会让所有模型渲染成纯黑
const props = `        tilingOffset:   { value: [1.0, 1.0, 0.0, 0.0] }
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
        colorBrightness: { value: 1.0, target: cubelandParams.x }
        baseLight: { value: 0.0, target: cubelandParams.y }
        textureColorWeight: { value: 1.0, target: cubelandParams.z }
        normalMinZ: { value: 0.0, target: cubelandParams.w }
        emissive:       { value: [0.0, 0.0, 0.0, 1.0], linear: true }
        emissionColor:  { value: [0.0, 0.0, 0.0, 1.0], target: emissive, linear: true }
        normalMap:      { value: normal }
        baseTexture:    { value: white, target: baseColorMap }
        mainTexture:    { value: white, target: baseColorMap }
        shadeMap1:      { value: white }
        shadeMap2:      { value: white }
        specularMap:    { value: white }
        emissiveMap:    { value: grey }`;

function buildToonPass(name) {
  return `  - name: ${name}
    passes:
    - vert: toon-vs:vert
      frag: toon-fs:frag
      embeddedMacros: { USE_NORMAL_MAP: true, USE_BASE_COLOR_MAP: true }
      properties:
${props}`;
}

function buildToonEffect(techniqueNames) {
  const techniques = techniqueNames.map((name) => buildToonPass(name)).join('\n');
  const header = `// CubeLand compat layer based on engine legacy/toon
CCEffect %{
  techniques:
${techniques}
}%`;
  return header + '\n' + shaderBody;
}

const outlineEffect = `// CubeLand outline compat layer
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
}%`;

const map = {
  'voxel.effect': buildToonEffect(['opaque']),
  'wall.effect': buildToonEffect(['opaque']),
  'large-cube.effect': buildToonEffect(['opaque']),
  'ice-shell.effect': buildToonEffect(['opaque']),
  'shrinking-cover.effect': buildToonEffect(['opaque']),
  'blaster.effect': buildToonEffect(['opaque', 'hidden']),
  'golden.effect': buildToonEffect(['opaque', 'hidden']),
  'mechanic.effect': buildToonEffect(['opaque', 'double-sided', 'transparent', 'render-above']),
  'cubeland-toon-base.effect': buildToonEffect(['opaque', 'hidden']),
  'blaster-outline.effect': outlineEffect,
  'cubeland-outline-base.effect': outlineEffect,
};

for (const [file, content] of Object.entries(map)) {
  const target = path.join(outDir, file);
  fs.writeFileSync(target, content, 'utf8');
  console.log('Wrote', target);
}

console.log('Done.');
