import { useRef, useState } from 'react';
import {
    Btn,
    CardCanvas,
    NumberField,
    PageTitle,
    Panel,
} from '@/components/butterfly-ui';
import { CONFIG } from '@/config/cardConfig';
import { downloadCard } from '@/lib/renderCard';
import type { CardRecord } from '@/lib/butterfly-mock';
import { useApp } from '@/context/app-context';

const blank = {
    username: '',
    photo: null as string | null,
    gold: 0,
    purple: 0,
    price: 0,
};

export default function CreateCardPage() {
    const { nextCardId, saveCard } = useApp();
    const [form, setForm] = useState(blank);
    const [saved, setSaved] = useState<CardRecord | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [downloadError, setDownloadError] = useState('');
    const file = useRef<HTMLInputElement>(null);

    const update = (patch: Partial<typeof form>) => {
        setForm((current) => ({ ...current, ...patch }));
        setSaved(null);
        setDownloadError('');
    };

    const pick = (selected?: File) => {
        if (!selected) return;
        if (!selected.type.startsWith('image/')) {
            setErrors((current) => ({
                ...current,
                photo: 'Please choose an image file.',
            }));
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            update({ photo: reader.result as string });
            setErrors((current) => ({ ...current, photo: '' }));
        };
        reader.readAsDataURL(selected);
    };

    const generate = () => {
        const nextErrors: Record<string, string> = {};
        if (form.username.trim().length < 2) {
            nextErrors.username = 'Enter a username (at least 2 characters).';
        }
        if (!form.photo) {
            nextErrors.photo = 'Upload a profile image.';
        }
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length) return;

        const record: CardRecord = {
            id: saved?.id ?? nextCardId,
            ...form,
            username: form.username.trim(),
            createdAt: new Date().toISOString().slice(0, 10),
        };
        setSaved(record);
        saveCard(record);
    };

    const reset = () => {
        setForm(blank);
        setSaved(null);
        setErrors({});
        setDownloadError('');
        if (file.current) file.current.value = '';
    };

    const download = () => {
        setDownloadError('');
        void downloadCard(form, saved?.id ?? nextCardId).catch(() =>
            setDownloadError('Unable to download the card image.'),
        );
    };

    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Create Card"
                    sub="Fill in the details; the card updates as you type."
                />
                <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
                    <Panel className="space-y-5 p-6">
                        <div>
                            <label
                                htmlFor="username"
                                className="mb-1.5 block text-sm font-medium"
                            >
                                Member username
                            </label>
                            <input
                                id="username"
                                value={form.username}
                                onChange={(event) =>
                                    update({ username: event.target.value })
                                }
                                placeholder="e.g. MoonlitScribe"
                                className="h-11 w-full rounded-xl px-3 text-sm ring-1 ring-brand/25"
                            />
                            {errors.username && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.username}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium">
                                Profile image
                            </label>
                            <div className="flex items-center gap-4">
                                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand-lav ring-1 ring-brand/25">
                                    {form.photo ? (
                                        <img
                                            src={form.photo}
                                            alt="Profile preview"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-xs text-brand-dark/60">
                                            No image
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <input
                                        ref={file}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(event) =>
                                            pick(event.target.files?.[0])
                                        }
                                    />
                                    <Btn
                                        kind="ghost"
                                        type="button"
                                        onClick={() => file.current?.click()}
                                    >
                                        {form.photo
                                            ? 'Replace image'
                                            : 'Upload image'}
                                    </Btn>
                                </div>
                            </div>
                            {errors.photo && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.photo}
                                </p>
                            )}
                        </div>
                        <NumberField
                            label="Gold butterflies"
                            tone="gold"
                            value={form.gold}
                            max={CONFIG.maxPerType}
                            onChange={(gold) => update({ gold })}
                        />
                        <NumberField
                            label="Purple butterflies"
                            tone="purple"
                            value={form.purple}
                            max={CONFIG.maxPerType}
                            onChange={(purple) => update({ purple })}
                        />
                        <div>
                            <label
                                htmlFor="price"
                                className="mb-1.5 block text-sm font-medium"
                            >
                                Price
                            </label>
                            <input
                                id="price"
                                type="number"
                                min={0}
                                value={form.price}
                                onChange={(event) =>
                                    update({
                                        price:
                                            Math.max(
                                                0,
                                                Math.round(+event.target.value),
                                            ) || 0,
                                    })
                                }
                                placeholder="e.g. 500"
                                className="h-11 w-full rounded-xl px-3 text-sm ring-1 ring-brand/25"
                            />
                            <p className="mt-1 text-xs text-[#6b5a85]">
                                Displays on the card as +{form.price}.
                            </p>
                        </div>
                        <p className="text-xs text-[#6b5a85]">
                            Up to {CONFIG.maxPerType} per colour.
                        </p>
                        <div className="flex gap-3 pt-1">
                            <Btn type="button" onClick={generate}>
                                {saved ? 'Regenerate card' : 'Generate card'}
                            </Btn>
                            <Btn kind="ghost" type="button" onClick={reset}>
                                Reset
                            </Btn>
                        </div>
                    </Panel>
                    <Panel className="p-6">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                            <h2 className="font-display text-2xl font-bold text-brand-dark">
                                Live preview
                            </h2>
                            <Btn type="button" onClick={download}>
                                Download PNG
                            </Btn>
                        </div>
                        <CardCanvas
                            data={form}
                            className="rounded-xl ring-1 ring-brand/10"
                        />
                        {saved && (
                            <p
                                role="status"
                                className="mt-3 rounded-xl bg-brand-lav px-4 py-2.5 text-sm text-brand-dark"
                            >
                                Card {saved.id} for {saved.username} is ready.
                            </p>
                        )}
                        {downloadError && (
                            <p
                                role="alert"
                                className="mt-3 text-sm text-red-600"
                            >
                                {downloadError}
                            </p>
                        )}
                    </Panel>
                </div>
            </div>
        </>
    );
}
