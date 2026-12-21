export interface CardRecord {
    id: string;
    username: string;
    gold: number;
    purple: number;
    photo: string | null;
    createdAt: string;
    price: number;
}

export interface Tx {
    id: string;
    member: string;
    type: string;
    gold: number;
    purple: number;
    date: string;
}

export const mockCards: CardRecord[] = [
    {
        id: 'BC-1001',
        username: 'MoonlitScribe',
        gold: 8,
        purple: 12,
        photo: null,
        createdAt: '2026-12-18',
        price: 500,
    },
    {
        id: 'BC-1002',
        username: 'LotusReader',
        gold: 3,
        purple: 5,
        photo: null,
        createdAt: '2026-12-15',
        price: 300,
    },
    {
        id: 'BC-1003',
        username: 'JadeWhisper',
        gold: 1,
        purple: 2,
        photo: null,
        createdAt: '2026-12-12',
        price: 200,
    },
    {
        id: 'BC-1004',
        username: 'NightOwlNovels',
        gold: 15,
        purple: 9,
        photo: null,
        createdAt: '2026-12-09',
        price: 800,
    },
    {
        id: 'BC-1005',
        username: 'SakuraDreams',
        gold: 6,
        purple: 4,
        photo: null,
        createdAt: '2026-12-03',
        price: 500,
    },
    {
        id: 'BC-1006',
        username: 'AzureTranslator',
        gold: 0,
        purple: 7,
        photo: null,
        createdAt: '2026-11-28',
        price: 400,
    },
];

export const mockTx: Tx[] = [
    {
        id: 'TX-5006',
        member: 'MoonlitScribe',
        type: 'Card issued',
        gold: 8,
        purple: 12,
        date: '2026-12-18',
    },
    {
        id: 'TX-5005',
        member: 'LotusReader',
        type: 'Butterfly top-up',
        gold: 1,
        purple: 2,
        date: '2026-12-16',
    },
    {
        id: 'TX-5004',
        member: 'LotusReader',
        type: 'Card issued',
        gold: 2,
        purple: 3,
        date: '2026-12-15',
    },
    {
        id: 'TX-5003',
        member: 'JadeWhisper',
        type: 'Card issued',
        gold: 1,
        purple: 2,
        date: '2026-12-12',
    },
    {
        id: 'TX-5002',
        member: 'NightOwlNovels',
        type: 'Card issued',
        gold: 15,
        purple: 9,
        date: '2026-12-09',
    },
    {
        id: 'TX-5001',
        member: 'SakuraDreams',
        type: 'Card issued',
        gold: 6,
        purple: 4,
        date: '2026-12-03',
    },
];
