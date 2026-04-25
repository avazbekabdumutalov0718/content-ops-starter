import { createRecord, deleteRecord, listRecords, updateRecord } from '../../../lib/inMemoryDb';

export default function handler(req, res) {
    const { entity } = req.query;

    if (req.method === 'GET') {
        return res.status(200).json({ data: listRecords(entity) });
    }

    if (req.method === 'POST') {
        const created = createRecord(entity, req.body);
        return created
            ? res.status(201).json({ data: created })
            : res.status(404).json({ error: 'Unknown entity' });
    }

    if (req.method === 'PUT') {
        const updated = updateRecord(entity, req.body?.id, req.body);
        return updated
            ? res.status(200).json({ data: updated })
            : res.status(404).json({ error: 'Record not found' });
    }

    if (req.method === 'DELETE') {
        const ok = deleteRecord(entity, req.body?.id);
        return ok ? res.status(200).json({ ok: true }) : res.status(404).json({ error: 'Record not found' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
