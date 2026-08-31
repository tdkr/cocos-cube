/*uuid:255e9b67-98e5-492b-aff9-a4cea4757dac,compressedUuid:255e9tnmOVJK6/5pM6kdX2s*/
export function parseColorType(e) {
    if ('number' == typeof e) {
        return e;
    }
    var t = String(null != e ? e : 'None');
    var n = ColorType[t];
    return 'number' == typeof n ? n : ColorType.None;
}
export enum ColorType {
    None = 0,
    Beige = 1,
    Black = 2,
    Blue = 3,
    Brown = 4,
    DarkGreen = 5,
    Green = 6,
    Orange = 7,
    Pink = 8,
    Purple = 9,
    Red = 10,
    Turquoise = 11,
    Yellow = 12,
    White = 13,
    Gray = 14,
    DarkGray = 15,
    Lilac = 16,
    Champagne = 17,
    DarkRed = 18,
    Greenish = 19,
    Orangish = 20,
    Golden = 21
}
