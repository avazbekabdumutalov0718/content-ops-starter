import { useState } from 'react';
import AppShell from '../components/masteryhub/AppShell';
import { learnSections } from '../lib/masteryhub';
import { EmptyState, FilterTabs, StyledSection, TopicCard } from '../components/masteryhub/components';

export default function LearnPage() {
    const [mode, setMode] = useState('Listening');

    return (
        <AppShell title="Learn" subtitle="Listening/Reading is a global toggle within the Learn section">
            <FilterTabs tabs={['Listening', 'Reading']} activeTab={mode} setActiveTab={setMode} />
            <section className="mh-grid">
                {learnSections.map((section) => (
                    <TopicCard key={section} title={section} />
                ))}
            </section>
            <StyledSection title={`${mode} Workspace`} mode="learn">
                <EmptyState title="No learning content available yet" />
            </StyledSection>
        </AppShell>
    );
}
