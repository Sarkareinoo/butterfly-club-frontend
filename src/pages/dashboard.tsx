import { PageTitle, Panel } from '@/components/butterfly-ui';
import { useApp } from '@/context/app-context';

export default function Dashboard() {
    const { cards, transactions } = useApp();
    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Dashboard"
                    sub="A quiet overview of the club."
                />
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                    {[
                        [
                            'Total Members',
                            new Set(cards.map((card) => card.username)).size,
                            'text-brand-dark',
                        ],
                        ['Cards Created', cards.length, 'text-brand-dark'],
                        [
                            'Gold Butterflies',
                            cards.reduce((sum, card) => sum + card.gold, 0),
                            'text-brand-gold',
                        ],
                        [
                            'Purple Butterflies',
                            cards.reduce((sum, card) => sum + card.purple, 0),
                            'text-brand',
                        ],
                    ].map(([label, value, color]) => (
                        <Panel key={label as string} className="p-5">
                            <p className="text-sm text-[#6b5a85]">
                                {label as string}
                            </p>
                            <p
                                className={`mt-2 font-display text-5xl font-bold ${color}`}
                            >
                                {value}
                            </p>
                        </Panel>
                    ))}
                </div>
                <Panel className="mt-6 overflow-x-auto p-5">
                    <h2 className="mb-3 font-display text-2xl font-bold text-brand-dark">
                        Recent transactions
                    </h2>
                    <table className="w-full min-w-[560px] text-left text-sm">
                        <thead className="text-[#6b5a85]">
                            <tr>
                                {[
                                    'ID',
                                    'Member',
                                    'Type',
                                    'Gold',
                                    'Purple',
                                    'Date',
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="py-2 font-medium"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.slice(0, 6).map((transaction) => (
                                <tr
                                    key={transaction.id}
                                    className="border-t border-brand/10"
                                >
                                    <td className="py-2.5 text-[#6b5a85]">
                                        {transaction.id}
                                    </td>
                                    <td>{transaction.member}</td>
                                    <td>{transaction.type}</td>
                                    <td>{transaction.gold}</td>
                                    <td>{transaction.purple}</td>
                                    <td>{transaction.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Panel>
            </div>
        </>
    );
}
