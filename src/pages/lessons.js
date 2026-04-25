import AppShell from '../components/masteryhub/AppShell';
import { lessonModel, lessonSections } from '../lib/masteryhub';
import { EmptyState, LessonCard, StyledSection } from '../components/masteryhub/components';

export default function LessonsPage() {
    return (
        <AppShell title="Lessons" subtitle="Structured academic lesson delivery">
            <section className="mh-grid">
                {lessonSections.map((section) => (
                    <LessonCard key={section} title={section} />
                ))}
            </section>
            <StyledSection title="Lesson Data Model" mode="lessons">
                <ul className="mh-list">
                    {lessonModel.map((field) => (
                        <li key={field}>{field}</li>
                    ))}
                </ul>
                <EmptyState title="No lessons created yet" />
            </StyledSection>
        </AppShell>
    );
}
