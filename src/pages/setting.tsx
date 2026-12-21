import { PageTitle, Panel } from '@/components/butterfly-ui';
import { CONFIG } from '@/config/cardConfig';

export default function Setting() {
    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Settings"
                    sub="Placeholder preferences for the prototype."
                />
                <Panel className="max-w-xl space-y-4 p-6">
                    {[
                        ['Club name', 'Butterfly Club'],
                        ['Card ID prefix', 'BC-'],
                        [
                            'Max butterflies per colour',
                            String(CONFIG.maxPerType),
                        ],
                    ].map(([label, value]) => (
                        <label
                            key={label}
                            className="block text-sm font-medium"
                        >
                            {label}
                            <input
                                defaultValue={value}
                                className="mt-1.5 block w-full rounded-xl px-3 py-2.5 font-normal ring-1 ring-brand/25"
                            />
                        </label>
                    ))}
                    <p className="text-xs text-[#6b5a85]">
                        Settings are not persisted yet.
                    </p>
                </Panel>
            </div>
        </>
    );
}
