import cardUrl from '@/assets/card-hd.jpg';
import { PageTitle, Panel } from '@/components/butterfly-ui';
import { CARD, CONFIG } from '@/config/cardConfig';

export default function CardTemplate() {
    return (
        <>
            <div className="p-5 md:p-8">
                <PageTitle
                    title="Card Templates"
                    sub="The original template is never modified; everything is drawn on top of it."
                />
                <Panel className="p-5">
                    <img
                        src={cardUrl}
                        alt="Blank membership card template"
                        className="w-full max-w-3xl rounded-lg ring-1 ring-brand/10"
                    />
                    <p className="mt-3 text-sm text-[#6b5a85]">
                        Template size {CARD.width} × {CARD.height}px.
                    </p>
                    <pre className="mt-3 overflow-x-auto rounded-xl bg-brand-lav p-4 text-xs">
                        {JSON.stringify(CONFIG, null, 2)}
                    </pre>
                </Panel>
            </div>
        </>
    );
}
