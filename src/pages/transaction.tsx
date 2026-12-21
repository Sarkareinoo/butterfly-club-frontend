import { PageTitle, Panel } from '@/components/butterfly-ui';
import { useApp } from '@/context/app-context';

export default function Transaction() {
    const { transactions } = useApp();
    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Transactions"
                    sub="Card issues and butterfly top-ups."
                />
                <Panel className="overflow-x-auto p-5">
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
                                    <th key={heading} className="py-2">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((transaction) => (
                                <tr
                                    key={transaction.id}
                                    className="border-t border-brand/10"
                                >
                                    <td className="py-2.5">{transaction.id}</td>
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
