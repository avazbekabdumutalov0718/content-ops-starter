import AppShell from '../../components/masteryhub/AppShell';
import { onboardingSteps } from '../../lib/masteryhub';
import { EmptyState, StyledSection } from '../../components/masteryhub/components';

export default function OnboardingPage() {
    return (
        <AppShell title="Onboarding" subtitle="Personalize IELTS setup before adding content">
            <section className="mh-grid">
                {onboardingSteps.map((step) => (
                    <StyledSection key={step} title={step} mode="learn">
                        <EmptyState title="No data configured yet" />
                    </StyledSection>
                ))}
            </section>
        </AppShell>
    );
}
