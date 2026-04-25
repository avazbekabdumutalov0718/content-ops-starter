import Link from 'next/link';
import { FeedbackButton } from './AppShell';

export function EmptyState({ title, description = 'Add your first item from Admin Panel' }) {
    return (
        <div className="mh-empty">
            <p className="mh-empty-title">{title}</p>
            <p className="mh-empty-description">{description}</p>
        </div>
    );
}

export function ProgressCard({ title, message, action }) {
    return (
        <article className="mh-card mh-card-dashboard">
            <h3>{title}</h3>
            <EmptyState title={message} description={action} />
        </article>
    );
}

export function WordCard({ title }) {
    return (
        <article className="mh-card mh-vocab-card">
            <h3>{title}</h3>
            <EmptyState title="No words added yet" />
        </article>
    );
}

export function TopicCard({ title }) {
    return (
        <article className="mh-card">
            <h3>{title}</h3>
            <EmptyState title="No topic content yet" />
        </article>
    );
}

export function LessonCard({ title }) {
    return (
        <article className="mh-card mh-lessons-card">
            <h3>{title}</h3>
            <EmptyState title="No lessons created yet" />
        </article>
    );
}

export function TestCard({ title }) {
    return (
        <article className="mh-card mh-tests-card">
            <h3>{title}</h3>
            <EmptyState title="No tests available yet" />
        </article>
    );
}

export function SearchBar({ placeholder = 'Search...' }) {
    return <input className="mh-input" type="search" placeholder={placeholder} />;
}

export function FilterTabs({ tabs, activeTab, setActiveTab }) {
    return (
        <div className="mh-filter-tabs">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    className={activeTab === tab ? 'mh-filter-tab active' : 'mh-filter-tab'}
                    onClick={() => setActiveTab(tab)}
                    type="button"
                >
                    {tab}
                </button>
            ))}
        </div>
    );
}

export function AdminTable({ entity }) {
    return (
        <div className="mh-table-wrap">
            <table className="mh-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Status</th>
                        <th>Updated</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td colSpan={4}>
                            <EmptyState title={`No ${entity.toLowerCase()} added yet`} />
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export function AuthForm({ title, submitLabel, children }) {
    return (
        <section className="mh-auth">
            <FeedbackButton />
            <h1>{title}</h1>
            <div className="mh-auth-card">
                {children}
                <button className="mh-button" type="button">
                    {submitLabel}
                </button>
            </div>
        </section>
    );
}

export function StyledSection({ title, mode = 'learn', children }) {
    return (
        <section className={`mh-section mh-${mode}`}>
            <h2>{title}</h2>
            {children}
        </section>
    );
}

export function QuickLinks() {
    return (
        <div className="mh-quick-links">
            <Link href="/auth/login">Login</Link>
            <Link href="/auth/register">Register</Link>
            <Link href="/onboarding">Onboarding</Link>
            <Link href="/dashboard">Open Dashboard</Link>
        </div>
    );
}
