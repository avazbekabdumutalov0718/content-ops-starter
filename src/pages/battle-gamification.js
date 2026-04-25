import AppShell from '../components/masteryhub/AppShell';
import { battleSections } from '../lib/masteryhub';
import { EmptyState, StyledSection } from '../components/masteryhub/components';

export default function BattlePage() {
    return (
        <AppShell title="Battle & Gamification" subtitle="Dynamic learning journey and gamified competition">
            <section className="mh-grid">
                {battleSections.map((section) => (
                    <StyledSection key={section} title={section} mode="battle">
                        <EmptyState title={`No ${section.toLowerCase()} yet`} />
                    </StyledSection>
                ))}
            </section>
        </AppShell>
    );
}
