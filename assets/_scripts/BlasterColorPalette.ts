/*uuid:43175efe-56c9-46e2-b3a1-faae545e30b7,compressedUuid:431757+VslG4rOh+q5UXjC3*/
import { ColorType } from './ColorType';
import { getUnityVoxelColor } from './VoxelColorPalette';

export function getUnityBlasterPalette(type: ColorType) {
    const base = getUnityVoxelColor(type);
    // Berry-tinted shadows and a softer reflection on the sugar glaze.
    const shadow = { r: 0.52 * base.r + 0.07, g: 0.43 * base.g + 0.025, b: 0.57 * base.b + 0.09, a: 1 };
    const specular = { r: 0.25 * base.r + 0.2, g: 0.25 * base.g + 0.16, b: 0.25 * base.b + 0.21, a: 1 };
    return { base, shadow, specular };
}
