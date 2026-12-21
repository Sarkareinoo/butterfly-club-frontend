import { useEffect, useState } from 'react';
import {
    ArrowLeftRight,
    CreditCard,
    LayoutGrid,
    LayoutTemplate,
    Library,
    Menu,
    Settings,
    Users,
    X,
} from 'lucide-react';
import {
    NavLink,
    Outlet,
    useLocation,
} from 'react-router-dom';

const navItems = [
    { title: 'Dashboard', to: '/', icon: LayoutGrid },
    { title: 'Members', to: '/member', icon: Users },
    { title: 'Create Card', to: '/create-card', icon: CreditCard },
    { title: 'Card Collection', to: '/collection', icon: Library },
    { title: 'Transactions', to: '/transaction', icon: ArrowLeftRight },
    { title: 'Card Templates', to: '/card-template', icon: LayoutTemplate },
    { title: 'Settings', to: '/setting', icon: Settings },
] as const;

const titles: Record<string, string> = {
    '/': 'Dashboard',
    '/dashboard': 'Dashboard',
    '/member': 'Members',
    '/create-card': 'Create Card',
    '/collection': 'Card Collection',
    '/transaction': 'Transactions',
    '/card-template': 'Card Templates',
    '/setting': 'Settings',
};

export default function AppLayout() {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const title = titles[location.pathname] ?? 'Butterfly Club';

    useEffect(() => {
        document.title = `${title} - Butterfly Club`;
    }, [title]);

    return (
        <div className="min-h-screen md:flex">
            {open && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    className="fixed inset-0 z-30 bg-[#2A1747]/50 md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}
            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-brand/10 bg-white px-3 py-5 text-brand-dark transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="mb-6 flex items-center justify-between px-3">
                    <NavLink
                        to="/"
                        className="flex items-center gap-3"
                        onClick={() => setOpen(false)}
                    >
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-lav text-xl font-bold text-brand-gold ring-1 ring-brand-gold">
                            B
                        </span>
                        <span className="grid flex-1 text-left">
                            <span className="font-display text-xl leading-none font-bold text-brand-dark">
                                Butterfly Club
                            </span>
                            <span className="mt-1 text-xs text-[#6b5a85]">
                                Membership admin
                            </span>
                        </span>
                    </NavLink>
                    <button
                        type="button"
                        aria-label="Close navigation"
                        className="md:hidden"
                        onClick={() => setOpen(false)}
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="mb-4 rounded-xl bg-brand-lav px-3 py-2 text-sm text-brand-dark">
                    Test User&apos;s Team
                </div>

                <nav className="flex flex-col gap-1">
                    {navItems.map(({ title: itemTitle, to, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                                    isActive
                                        ? 'bg-brand-lav font-medium text-brand'
                                        : 'text-[#4a3566] hover:bg-brand-lav/60'
                                }`
                            }
                        >
                            <Icon className="size-[18px]" />
                            {itemTitle}
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-auto">
                    <p className="px-3 pb-2 text-xs text-[#6b5a85]">
                        Prototype · local mock data
                    </p>
                    <div className="flex items-center gap-3 rounded-xl px-3 py-2">
                        <span className="grid size-8 place-items-center rounded-full bg-brand-lav text-xs font-semibold text-brand">
                            TU
                        </span>
                        <span>
                            <span className="block text-sm font-medium">
                                Test User
                            </span>
                            <span className="block text-xs text-[#6b5a85]">
                                Test User&apos;s Team
                            </span>
                        </span>
                    </div>
                </div>
            </aside>

            <main className="min-w-0 flex-1">
                <header className="flex h-16 items-center gap-3 border-b border-sidebar-border/50 px-4 md:px-6">
                    <button
                        type="button"
                        aria-label="Open navigation"
                        className="md:hidden"
                        onClick={() => setOpen(true)}
                    >
                        <Menu className="size-5" />
                    </button>
                    <span className="text-sm font-medium">{title}</span>
                </header>
                <Outlet />
            </main>
        </div>
    );
}
