import { useState } from 'react';
import AppShell from '../../components/masteryhub/AppShell';
import { adminEntities, databaseTables } from '../../lib/masteryhub';
import { AdminTable, EmptyState, FilterTabs, SearchBar, StyledSection } from '../../components/masteryhub/components';

export default function AdminPage() {
    const [activeEntity, setActiveEntity] = useState(adminEntities[0]);

    return (
        <AppShell title="Admin Panel" subtitle="Manage all platform content manually with empty defaults">
            <div className="mh-admin-actions">
                <SearchBar placeholder="Search records..." />
                <div className="mh-button-row">
                    <button className="mh-button" type="button">
                        Add
                    </button>
                    <button className="mh-button mh-button-secondary" type="button">
                        Edit
                    </button>
                    <button className="mh-button mh-button-danger" type="button">
                        Delete
                    </button>
                </div>
            </div>
            <FilterTabs tabs={adminEntities} activeTab={activeEntity} setActiveTab={setActiveEntity} />
            <AdminTable entity={activeEntity} />
            <StyledSection title="Database tables" mode="admin">
                <ul className="mh-list mh-list-columns">
                    {databaseTables.map((table) => (
                        <li key={table}>{table}</li>
                    ))}
                </ul>
                <EmptyState title="No records created yet" />
            </StyledSection>
        </AppShell>
    );
}
