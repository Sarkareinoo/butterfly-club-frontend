import { CONFIG } from '../config/cardConfig';
/** Up to 10 butterflies: 2 per circle, filled left to right. Above 10: spread evenly (extras go to the left-most circles). */
export const split = (n: number, parts = 5) =>
    n <= parts * 2
        ? Array.from({ length: parts }, (_, i) =>
              Math.max(0, Math.min(2, n - i * 2)),
          )
        : Array.from(
              { length: parts },
              (_, i) => Math.floor(n / parts) + (i < n % parts ? 1 : 0),
          );
/** Grid-pack k icons centred on (0,0), largest size whose corners stay inside the circle. */
export function pack(k: number, aspect: number) {
    if (k <= 0)
        return { pts: [] as [number, number, number][], w: 0, h: 0 };
    if (k === 2) {
        const w = CONFIG.pairIconWidth;
        return {
            pts: [
                [-25, -25, 0],
                [25, 25, 0],
            ] as [number, number, number][],
            w,
            h: w * aspect,
        };
    } // diagonal pair, as in the design
    const cols = Math.ceil(Math.sqrt(k)),
        rows = Math.ceil(k / cols),
        g = CONFIG.iconGap;
    for (let w = CONFIG.iconMaxWidth; w >= 6; w--) {
        const h = w * aspect,
            pts: [number, number, number][] = [];
        for (let r = 0; r < rows; r++) {
            const n = r < rows - 1 ? cols : k - cols * (rows - 1);
            for (let c = 0; c < n; c++)
                pts.push([
                    (c - (n - 1) / 2) * (w + g),
                    (r - (rows - 1) / 2) * (h + g),
                    0,
                ]);
        }
        if (
            pts.every(
                ([x, y]) =>
                    Math.hypot(Math.abs(x) + w / 2, Math.abs(y) + h / 2) <=
                    CONFIG.circleRadius,
            )
        )
            return { pts, w, h };
    }
    return { pts: [], w: 0, h: 0 };
}
