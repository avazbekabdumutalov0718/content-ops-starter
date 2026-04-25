import AppShell from '../components/masteryhub/AppShell';
import { aiMentorSections } from '../lib/masteryhub';
import { EmptyState, StyledSection } from '../components/masteryhub/components';

export default function AiMentorPage() {
    return (
        <AppShell title="AI Mentor" subtitle="Futuristic AI-assisted IELTS guidance (empty by default)">
            <section className="mh-grid">
                {aiMentorSections.map((section) => (
                    <StyledSection key={section} title={section} mode="mentor">
                        <EmptyState title={`No ${section.toLowerCase()} yet`} />
                    </StyledSection>
                ))}
            </section>
        </AppShell>
    );
}
