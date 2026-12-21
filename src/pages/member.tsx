import { PageTitle, Panel } from '@/components/butterfly-ui';
import { useApp } from '@/context/app-context';

export default function Member() {
    const { members } = useApp();
    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Members"
                    sub={`${members.length} team members`}
                />
                <Panel className="overflow-x-auto p-5">
                    <table className="w-full min-w-[520px] text-left text-sm">
                        <thead className="text-[#6b5a85]">
                            <tr>
                                <th className="py-2">Username</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            {members.map((member) => (
                                <tr
                                    key={member.id}
                                    className="border-t border-brand/10"
                                >
                                    <td className="flex items-center gap-3 py-2.5">
                                        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-lav text-xs font-semibold text-brand">
                                            {member.name
                                                .slice(0, 2)
                                                .toUpperCase()}
                                        </span>
                                        {member.name}
                                    </td>
                                    <td>{member.email}</td>
                                    <td>{member.role}</td>
                                    <td>{member.joinedAt ?? '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Panel>
            </div>
        </>
    );
}
