import tplUrl from '../assets/card-hd.jpg';
import goldUrl from '../assets/gold-hd.png';
import purpleUrl from '../assets/purple-hd.png';
import { CARD, CONFIG } from '../config/cardConfig';
import { pack, split } from './layout';

export interface CardData {
    username: string;
    photo: string | null;
    gold: number;
    purple: number;
    price: number;
}
const cache = new Map<string, Promise<HTMLImageElement>>();
async function removeWhiteBackground(
    source: HTMLImageElement,
): Promise<HTMLImageElement> {
    const canvas = document.createElement('canvas');
    canvas.width = source.naturalWidth;
    canvas.height = source.naturalHeight;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return source;

    context.drawImage(source, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    for (let index = 0; index < pixels.data.length; index += 4) {
        const [red, green, blue] = pixels.data.slice(index, index + 3);
        const whiteness = Math.min(red, green, blue);
        if (whiteness >= 245) {
            pixels.data[index + 3] = 0;
        }
    }
    context.putImageData(pixels, 0, 0);

    let left = canvas.width;
    let top = canvas.height;
    let right = -1;
    let bottom = -1;
    for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
            const alpha = pixels.data[(y * canvas.width + x) * 4 + 3];
            if (alpha > 0) {
                left = Math.min(left, x);
                top = Math.min(top, y);
                right = Math.max(right, x);
                bottom = Math.max(bottom, y);
            }
        }
    }

    if (right < left || bottom < top) return source;

    const cropped = document.createElement('canvas');
    cropped.width = right - left + 1;
    cropped.height = bottom - top + 1;
    const croppedContext = cropped.getContext('2d');
    if (!croppedContext) return source;
    croppedContext.drawImage(
        canvas,
        left,
        top,
        cropped.width,
        cropped.height,
        0,
        0,
        cropped.width,
        cropped.height,
    );

    return new Promise((resolve, reject) => {
        const transparent = new Image();
        transparent.onload = () => resolve(transparent);
        transparent.onerror = reject;
        transparent.src = cropped.toDataURL('image/png');
    });
}
const load = (src: string, removeBackground = true) => {
    if (!cache.has(src))
        cache.set(
            src,
            new Promise((res, rej) => {
                const i = new Image();
                i.onload = () =>
                    void (removeBackground
                        ? removeWhiteBackground(i).then(res).catch(rej)
                        : res(i));
                i.onerror = rej;
                i.crossOrigin = 'anonymous';
                i.src = src;
            }),
        );
    return cache.get(src)!;
};
function cover(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number,
) {
    const s = Math.max(w / img.width, h / img.height),
        dw = img.width * s,
        dh = img.height * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
function butterflies(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    total: number,
    cy: number,
) {
    split(total).forEach((k, i) => {
        const { pts, w, h } = pack(k, img.height / img.width);
        pts.forEach(([dx, dy, angle]) => {
            ctx.save();
            ctx.translate(CONFIG.circleCenters[i] + dx, cy + dy);
            ctx.rotate((angle * Math.PI) / 180);
            ctx.drawImage(img, -w / 2, -h / 2, w, h);
            ctx.restore();
        });
    });
}
export async function renderCard(canvas: HTMLCanvasElement, d: CardData) {
    const n = CONFIG.name;
    try {
        await Promise.race([
            document.fonts.load(`${n.weight} ${n.size}px Lora`),
            new Promise((resolve) => setTimeout(resolve, 500)),
        ]);
    } catch {
        /* fallback font */
    }
    const [tpl, g, p, photo] = await Promise.all([
        load(tplUrl, false),
        load(goldUrl),
        load(purpleUrl),
        d.photo ? load(d.photo, false) : null,
    ]);
    canvas.width = CARD.outputWidth;
    canvas.height = CARD.outputHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.scale(CARD.scale, CARD.scale);
    ctx.drawImage(tpl, 0, 0, CARD.width, CARD.height);
    if (photo) {
        const ph = CONFIG.photo;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(ph.x, ph.y, ph.w, ph.h, ph.radius);
        ctx.clip();
        cover(ctx, photo, ph.x, ph.y, ph.w, ph.h);
        ctx.restore();
    }
    if (d.username) {
        let size = n.size;
        ctx.fillStyle = n.color;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        do {
            ctx.font = `${n.weight} ${size}px ${n.font}`;
            size--;
        } while (ctx.measureText(d.username).width > n.maxWidth && size > 10);
        ctx.fillText(d.username, n.x, n.y);
    }
    if (d.price > 0) {
        const p = CONFIG.price;
        ctx.fillStyle = p.color;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'right';
        ctx.font = `${p.weight} ${p.size}px ${p.font}`;
        ctx.fillText(`+${d.price}`, p.x, p.y);
    }
    butterflies(ctx, g, d.gold, CONFIG.goldRowY);
    butterflies(ctx, p, d.purple, CONFIG.purpleRowY);
}
export async function cardToDataUrl(d: CardData) {
    const c = document.createElement('canvas');
    await renderCard(c, d);
    return c.toDataURL('image/png');
}
export async function downloadCard(d: CardData, id: string) {
    const c = document.createElement('canvas');
    await renderCard(c, d);

    const blob = await new Promise<Blob>((resolve, reject) => {
        c.toBlob((result) => {
            if (result) {
                resolve(result);
            } else {
                reject(new Error('Unable to create the card image.'));
            }
        }, 'image/png');
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${id}-${d.username.replace(/\W+/g, '_') || 'card'}.png`;
    anchor.rel = 'noopener';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
