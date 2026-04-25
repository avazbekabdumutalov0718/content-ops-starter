import AppShell from '../components/masteryhub/AppShell';
import { dashboardCards } from '../lib/masteryhub';
import { ProgressCard } from '../components/masteryhub/components';

export default function DashboardPage() {
    return (
        <AppShell title="Dashboard" subtitle="Daily plan, progress, streak, recommendations, and continue learning">
            <section className="mh-grid">
                {dashboardCards.map((card) => (
                    <ProgressCard key={card.title} {...card} />
                ))}
            </section>
        </AppShell>
    );
}
