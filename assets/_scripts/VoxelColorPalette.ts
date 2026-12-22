/*uuid:b979ed93-47f6-4f65-95c1-f34fa2b21890,compressedUuid:b979e2TR/ZPZZXB80+ishiQ*/
import { ColorType } from './ColorType';

// Shared by each candy cube and the blaster that targets it.
const candyColors: Record<ColorType, number> = {
    [ColorType.None]: 0x000000,
    [ColorType.Beige]: 0xffd7ad,
    [ColorType.Black]: 0x362743,
    [ColorType.Blue]: 0x358aff,
    [ColorType.Brown]: 0xa56143,
    [ColorType.DarkGreen]: 0x16924b,
    [ColorType.Green]: 0x4ae875,
    [ColorType.Orange]: 0xffaa24,
    [ColorType.Pink]: 0xff77bb,
    [ColorType.Purple]: 0x843ce6,
    [ColorType.Red]: 0xf52e4b,
    [ColorType.Turquoise]: 0x44e8ff,
    [ColorType.Yellow]: 0xffe535,
    [ColorType.White]: 0xfff9f4,
    [ColorType.Gray]: 0xafa7c0,
    [ColorType.DarkGray]: 0x665d7c,
    [ColorType.Lilac]: 0xc08bff,
    [ColorType.Champagne]: 0xd71989,
    [ColorType.DarkRed]: 0x941c42,
    [ColorType.Greenish]: 0x0ebda1,
    [ColorType.Orangish]: 0xff652c,
    [ColorType.Golden]: 0xffce62
};

export function getUnityVoxelColor(type: ColorType) {
    const rgb = candyColors[type] ?? candyColors[ColorType.None];
    return { r: (rgb >> 16) / 255, g: ((rgb >> 8) & 255) / 255, b: (rgb & 255) / 255, a: 1 };
}
