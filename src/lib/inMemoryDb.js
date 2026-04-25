const store = {
    users: [],
    profiles: [],
    skills: [],
    topics: [],
    words: [],
    collocations: [],
    phrases: [],
    articles: [],
    lessons: [],
    tests: [],
    questions: [],
    user_progress: [],
    saved_words: [],
    flashcards: [],
    feedback: [],
    courses: [],
    teachers: [],
    challenges: [],
    leaderboard: []
};

export function listRecords(entity) {
    return store[entity] || [];
}

export function createRecord(entity, payload = {}) {
    if (!store[entity]) return null;
    const next = { id: Date.now().toString(), ...payload };
    store[entity].push(next);
    return next;
}

export function updateRecord(entity, id, payload = {}) {
    if (!store[entity]) return null;
    const idx = store[entity].findIndex((item) => item.id === id);
    if (idx === -1) return null;
    store[entity][idx] = { ...store[entity][idx], ...payload };
    return store[entity][idx];
}

export function deleteRecord(entity, id) {
    if (!store[entity]) return false;
    const startLen = store[entity].length;
    store[entity] = store[entity].filter((item) => item.id !== id);
    return store[entity].length < startLen;
}
