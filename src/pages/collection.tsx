import { useMemo, useState } from 'react';
import {
    Btn,
    CardCanvas,
    PageTitle,
    Panel,
    Thumb,
} from '@/components/butterfly-ui';
import type { CardRecord } from '@/lib/butterfly-mock';
import { downloadCard } from '@/lib/renderCard';
import { useApp } from '@/context/app-context';

export default function Collection() {
    const { cards } = useApp();
    const [query, setQuery] = useState('');
    const [view, setView] = useState<CardRecord | null>(null);
    const list = useMemo(
        () =>
            cards.filter((card) =>
                card.username.toLowerCase().includes(query.toLowerCase()),
            ),
        [cards, query],
    );

    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Card Collection"
                    sub={`${list.length} of ${cards.length} cards`}
                    action={
                        <input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search username"
                            aria-label="Search by username"
                            className="h-11 w-56 rounded-xl bg-white px-3 text-sm ring-1 ring-brand/25"
                        />
                    }
                />
                {!list.length && (
                    <Panel className="p-10 text-center text-sm text-[#6b5a85]">
                        No cards match your search.
                    </Panel>
                )}
                <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
                    {list.map((card) => (
                        <Panel key={card.id} className="p-4">
                            <Thumb data={card} />
                            <div className="mt-3 flex items-center justify-between">
                                <h3 className="font-semibold">
                                    {card.username}
                                </h3>
                            </div>
                            <p className="mt-1 text-xs text-[#6b5a85]">
                                {card.id} · created {card.createdAt}
                            </p>
                            <p className="mt-1 text-sm">
                                <span className="text-brand-gold">●</span>{' '}
                                {card.gold} gold
                                <span className="ml-3 text-brand">●</span>{' '}
                                {card.purple} purple
                            </p>
                            <div className="mt-3 flex gap-2">
                                <Btn
                                    kind="ghost"
                                    className="!px-3 !py-2"
                                    onClick={() => setView(card)}
                                >
                                    Details
                                </Btn>
                                <Btn
                                    className="!px-3 !py-2"
                                    onClick={() => downloadCard(card, card.id)}
                                >
                                    Download PNG
                                </Btn>
                            </div>
                        </Panel>
                    ))}
                </div>
                {view && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="fixed inset-0 z-20 grid place-items-center bg-[#2A1747]/50 p-4"
                        onClick={() => setView(null)}
                    >
                        <div
                            className="w-full max-w-3xl rounded-2xl bg-white p-6"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <h2 className="font-display text-3xl font-bold text-brand-dark">
                                    {view.username}
                                </h2>
                                <Btn kind="ghost" onClick={() => setView(null)}>
                                    Close
                                </Btn>
                            </div>
                            <CardCanvas
                                data={view}
                                className="rounded-xl ring-1 ring-brand/10"
                            />
                            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                                {[
                                    ['Card ID', view.id],
                                    ['Created', view.createdAt],
                                    ['Gold', view.gold],
                                    ['Purple', view.purple],
                                ].map(([label, value]) => (
                                    <div key={label}>
                                        <dt className="text-[#6b5a85]">
                                            {label}
                                        </dt>
                                        <dd className="font-medium">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
