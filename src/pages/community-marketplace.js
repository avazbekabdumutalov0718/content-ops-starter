import AppShell from '../components/masteryhub/AppShell';
import { communitySections } from '../lib/masteryhub';
import { EmptyState, StyledSection } from '../components/masteryhub/components';

export default function CommunityMarketplacePage() {
    return (
        <AppShell title="Community & Marketplace" subtitle="Social collaboration and teacher marketplace">
            <section className="mh-grid">
                {communitySections.map((section) => (
                    <StyledSection key={section} title={section} mode="community">
                        <EmptyState title={`No ${section.toLowerCase()} yet`} />
                    </StyledSection>
                ))}
            </section>
        </AppShell>
    );
}
