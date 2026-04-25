import AppShell from '../components/masteryhub/AppShell';
import { questionTypes, testSections } from '../lib/masteryhub';
import { EmptyState, StyledSection, TestCard } from '../components/masteryhub/components';

export default function TestsPracticePage() {
    return (
        <AppShell title="Tests & Practice" subtitle="Exam-style test preparation with empty states">
            <section className="mh-grid">
                {testSections.map((section) => (
                    <TestCard key={section} title={section} />
                ))}
            </section>
            <StyledSection title="Question Types" mode="tests">
                <ul className="mh-list">
                    {questionTypes.map((type) => (
                        <li key={type}>{type}</li>
                    ))}
                </ul>
                <EmptyState title="No tests available yet" />
            </StyledSection>
        </AppShell>
    );
}
