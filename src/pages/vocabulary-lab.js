import AppShell from '../components/masteryhub/AppShell';
import { vocabularySections, vocabularyWordModel } from '../lib/masteryhub';
import { EmptyState, StyledSection, WordCard } from '../components/masteryhub/components';

export default function VocabularyLabPage() {
    return (
        <AppShell title="Vocabulary Lab" subtitle="Calm, focused vocabulary management with zero preloaded words">
            <section className="mh-grid">
                {vocabularySections.map((section) => (
                    <WordCard key={section} title={section} />
                ))}
            </section>
            <StyledSection title="Word Data Model" mode="vocabulary">
                <ul className="mh-list">
                    {vocabularyWordModel.map((field) => (
                        <li key={field}>{field}</li>
                    ))}
                </ul>
                <EmptyState title="No words added yet" />
            </StyledSection>
        </AppShell>
    );
}
