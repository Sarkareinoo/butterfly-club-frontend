import { useEffect, useRef, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { CARD } from '@/config/cardConfig';
import { cardToDataUrl, renderCard } from '@/lib/renderCard';
import type { CardData } from '@/lib/renderCard';

export const Panel = ({
    children,
    className = '',
}: {
    children: ReactNode;
    className?: string;
}) => (
    <section
        className={`rounded-2xl bg-white shadow-soft ring-1 ring-brand/10 ${className}`}
    >
        {children}
    </section>
);

export const PageTitle = ({
    title,
    sub,
    action,
}: {
    title: string;
    sub?: string;
    action?: ReactNode;
}) => (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
            <h1 className="font-display text-4xl font-bold text-brand-dark">
                {title}
            </h1>
            {sub && <p className="mt-1 text-sm text-[#6b5a85]">{sub}</p>}
        </div>
        {action}
    </header>
);

export const Btn = ({
    kind = 'primary',
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
    kind?: 'primary' | 'ghost';
}) => (
    <button
        {...props}
        className={`rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:opacity-40 ${
            kind === 'primary'
                ? 'bg-brand text-white hover:bg-brand-dark'
                : 'bg-brand-lav text-brand-dark hover:bg-[#e7d6fb]'
        } ${props.className ?? ''}`}
    />
);

export function CardCanvas({
    data,
    className = '',
}: {
    data: CardData;
    className?: string;
}) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (ref.current) {
            void renderCard(ref.current, data);
        }
    }, [data]);

    return (
        <canvas
            ref={ref}
            width={CARD.outputWidth}
            height={CARD.outputHeight}
            aria-label={`Membership card for ${data.username || 'member'}`}
            className={`h-auto w-full ${className}`}
        />
    );
}

export function Thumb({ data }: { data: CardData }) {
    const [src, setSrc] = useState('');

    useEffect(() => {
        void cardToDataUrl(data).then(setSrc);
    }, [data]);

    return src ? (
        <img src={src} alt={data.username} className="w-full rounded-lg" />
    ) : (
        <div
            className="w-full animate-pulse rounded-lg bg-brand-lav"
            style={{ aspectRatio: `${CARD.width}/${CARD.height}` }}
        />
    );
}

export function NumberField({
    label,
    value,
    onChange,
    max,
    tone,
    error,
}: {
    label: string;
    value: number;
    onChange: (n: number) => void;
    max: number;
    tone: 'gold' | 'purple';
    error?: string;
}) {
    const set = (n: number) =>
        onChange(Math.max(0, Math.min(max, Math.round(n) || 0)));
    const dot = tone === 'gold' ? 'bg-brand-gold' : 'bg-brand';

    return (
        <div>
            <label className="mb-1.5 flex items-center gap-2 text-sm font-medium">
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                {label}
            </label>
            <div className="flex w-44 items-center overflow-hidden rounded-xl ring-1 ring-brand/25">
                <button
                    type="button"
                    aria-label="Decrease"
                    onClick={() => set(value - 1)}
                    className="h-11 w-11 bg-brand-lav text-lg text-brand-dark hover:bg-[#e7d6fb]"
                >
                    -
                </button>
                <input
                    type="number"
                    min={0}
                    max={max}
                    value={value}
                    onChange={(event) => set(+event.target.value)}
                    className="h-11 w-full [appearance:textfield] text-center text-sm outline-none"
                />
                <button
                    type="button"
                    aria-label="Increase"
                    onClick={() => set(value + 1)}
                    className="h-11 w-11 bg-brand-lav text-lg text-brand-dark hover:bg-[#e7d6fb]"
                >
                    +
                </button>
            </div>
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
}
