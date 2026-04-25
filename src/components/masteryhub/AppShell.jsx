import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { feedbackTypes, primaryNav } from '../../lib/masteryhub';

export function FeedbackButton() {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    return (
        <>
            <button className="mh-feedback-fab" onClick={() => setOpen((v) => !v)} type="button">
                Feedback
            </button>
            {open && (
                <aside className="mh-feedback-panel">
                    <h3>Share Feedback</h3>
                    <label>
                        Issue type
                        <select className="mh-input">
                            {feedbackTypes.map((type) => (
                                <option key={type}>{type}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Message
                        <textarea className="mh-input" rows={3} placeholder="Describe your issue or idea" />
                    </label>
                    <label>
                        Page name
                        <input className="mh-input" readOnly value={router.pathname} />
                    </label>
                    <label>
                        Optional screenshot upload
                        <input className="mh-input" type="file" />
                    </label>
                    <label>
                        Status
                        <input className="mh-input" readOnly value="Open" />
                    </label>
                    <button className="mh-button" type="button">
                        Submit
                    </button>
                </aside>
            )}
        </>
    );
}

export default function AppShell({ title, subtitle, children }) {
    const router = useRouter();

    const navItems = useMemo(
        () =>
            primaryNav.map((item) => ({
                ...item,
                active: router.pathname === item.href
            })),
        [router.pathname]
    );

    return (
        <div className="mh-shell">
            <aside className="mh-sidebar">
                <h1>MASTERY HUB</h1>
                <p className="mh-sidebar-subtitle">Scalable IELTS platform</p>
                <nav>
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href} className={item.active ? 'active' : ''}>
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </aside>
            <main className="mh-main">
                <header className="mh-page-header">
                    <h2>{title}</h2>
                    {subtitle && <p>{subtitle}</p>}
                </header>
                {children}
            </main>
            <nav className="mh-bottom-nav">
                {navItems.slice(0, 5).map((item) => (
                    <Link key={item.href} href={item.href} className={item.active ? 'active' : ''}>
                        {item.label}
                    </Link>
                ))}
            </nav>
            <FeedbackButton />
        </div>
    );
}
