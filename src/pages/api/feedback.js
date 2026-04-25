import { createRecord, listRecords } from '../../lib/inMemoryDb';

export default function handler(req, res) {
    if (req.method === 'GET') {
        return res.status(200).json({ data: listRecords('feedback') });
    }

    if (req.method === 'POST') {
        const saved = createRecord('feedback', {
            issueType: req.body?.issueType,
            message: req.body?.message,
            pageName: req.body?.pageName,
            screenshotUrl: req.body?.screenshotUrl || null,
            status: req.body?.status || 'Open'
        });
        return res.status(201).json({ data: saved });
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
