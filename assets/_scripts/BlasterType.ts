/*uuid:974801ad-8cb0-486c-8ee8-ceb364102692,compressedUuid:97480GtjLBIbI7ozrNkECaS*/
export function parseBlasterType(e) {
    if ('number' == typeof e) {
        return e;
    }
    var t = String(null != e ? e : 'Normal');
    var n = BlasterType[t];
    return 'number' == typeof n ? n : BlasterType.Normal;
}
export enum BlasterType {
    Normal = 0,
    Key = 1,
    Lock = 2,
    Scissors = 3,
    Generator = 4,
    Hammer = 5,
    Sword = 6,
    Propeller = 7,
    StopSign = 8
}
