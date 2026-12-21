import { createContext, useContext } from 'react';
import type { CardRecord, Tx } from '@/lib/butterfly-mock';
import type { Member } from '@/context/AppContext';

export type AppContextValue = {
    cards: CardRecord[];
    transactions: Tx[];
    members: Member[];
    nextCardId: string;
    saveCard: (card: CardRecord) => void;
};

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
}
