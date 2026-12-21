import {
    useMemo,
    useState,
} from 'react';
import type { ReactNode } from 'react';
import {
    mockCards,
    mockTx,
} from '@/lib/butterfly-mock';
import type { CardRecord, Tx } from '@/lib/butterfly-mock';
import { AppContext } from '@/context/app-context';

export type Member = {
    id: number;
    name: string;
    email: string;
    role: string;
    joinedAt: string;
};

const mockMembers: Member[] = [
    {
        id: 1,
        name: 'Test User',
        email: 'test@example.com',
        role: 'Owner',
        joinedAt: '2026-12-18',
    },
];

export function AppProvider({ children }: { children: ReactNode }) {
    const [cards, setCards] = useState<CardRecord[]>(mockCards);
    const [transactions, setTransactions] = useState<Tx[]>(mockTx);

    const saveCard = (card: CardRecord) => {
        setCards((current) => {
            const exists = current.some((item) => item.id === card.id);
            return exists
                ? current.map((item) => (item.id === card.id ? card : item))
                : [card, ...current];
        });
        setTransactions((current) => [
            {
                id: `TX-${5001 + current.length}`,
                member: card.username,
                type: 'Card issued',
                gold: card.gold,
                purple: card.purple,
                date: card.createdAt,
            },
            ...current,
        ]);
    };

    const value = useMemo(
        () => ({
            cards,
            transactions,
            members: mockMembers,
            nextCardId: `BC-${1001 + cards.length}`,
            saveCard,
        }),
        [cards, transactions],
    );

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
