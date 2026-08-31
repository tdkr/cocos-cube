/*uuid:b979ed93-47f6-4f65-95c1-f34fa2b21890,compressedUuid:b979e2TR/ZPZZXB80+ishiQ*/
import { ColorType } from './ColorType';
var r: any = {};
r[ColorType.None] = o(0, 0, 0);
r[ColorType.Beige] = o(1, 0.89411765, 0.7411765);
r[ColorType.Black] = o(0.1882353, 0.2, 0.23529412);
r[ColorType.Blue] = o(0.16862746, 0.5137255, 0.8666667);
r[ColorType.Brown] = o(0.5372549, 0.40392157, 0.2);
r[ColorType.DarkGreen] = o(0.047058824, 0.5647059, 0);
r[ColorType.Green] = o(0, 0.90588236, 0.41568628);
r[ColorType.Orange] = o(1, 0.7058824, 0);
r[ColorType.Pink] = o(0.9843137, 0.33333334, 1);
r[ColorType.Purple] = o(0.54509807, 0.11764706, 0.93333334);
r[ColorType.Red] = o(0.78431374, 0.05490196, 0.05490196);
r[ColorType.Turquoise] = o(0.23921569, 0.9882353, 1);
r[ColorType.Yellow] = o(0.99215686, 1, 0);
r[ColorType.White] = o(0.90588236, 0.9372549, 0.98039216);
r[ColorType.Gray] = o(0.6054217, 0.62963855, 0.67);
r[ColorType.DarkGray] = o(0.3761739, 0.3907826, 0.42);
r[ColorType.Lilac] = o(0.7254902, 0.45882353, 1);
r[ColorType.Champagne] = o(0.85882354, 0, 0.5568628);
r[ColorType.DarkRed] = o(0.5568628, 0.023529412, 0);
r[ColorType.Greenish] = o(0.11764706, 0.6784314, 0.5882353);
r[ColorType.Orangish] = o(0.94509804, 0.3764706, 0);
r[ColorType.Golden] = o(0.9529412, 0.87058824, 0.79607844);
var a = r;
function o(e, t, i, n?) {
    void 0 === n && (n = 1);
    return {
        r: e,
        g: t,
        b: i,
        a: n
    };
}
export function getUnityVoxelColor(e) {
    var i;
    var r = null != (i = a[e]) ? i : a[ColorType.None];
    return Object.assign({}, r);
}
