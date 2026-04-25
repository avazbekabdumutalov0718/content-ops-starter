-- MASTERY HUB base schema (empty by default)
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(50) DEFAULT 'student',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    display_name VARCHAR(255),
    target_band DECIMAL(2,1),
    focus_skill VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE skills (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE topics (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(150) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE words (
    id BIGSERIAL PRIMARY KEY,
    word VARCHAR(150) NOT NULL,
    definition TEXT,
    example_sentence TEXT,
    collocations TEXT,
    synonyms TEXT,
    antonyms TEXT,
    band_level VARCHAR(30),
    topic_id BIGINT REFERENCES topics(id),
    skill_usage VARCHAR(50),
    pronunciation_audio_url TEXT,
    saved BOOLEAN DEFAULT FALSE,
    difficult BOOLEAN DEFAULT FALSE
);

CREATE TABLE collocations (
    id BIGSERIAL PRIMARY KEY,
    text_value TEXT NOT NULL,
    topic_id BIGINT REFERENCES topics(id)
);

CREATE TABLE phrases (
    id BIGSERIAL PRIMARY KEY,
    text_value TEXT NOT NULL,
    topic_id BIGINT REFERENCES topics(id)
);

CREATE TABLE articles (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    body TEXT,
    mode VARCHAR(20) CHECK (mode IN ('Listening', 'Reading')),
    topic_id BIGINT REFERENCES topics(id)
);

CREATE TABLE lessons (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    skill VARCHAR(50),
    level VARCHAR(50),
    ielts_band VARCHAR(30),
    content TEXT,
    practice_task TEXT,
    mini_test JSONB,
    status VARCHAR(30)
);

CREATE TABLE tests (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    test_type VARCHAR(50),
    topic_id BIGINT REFERENCES topics(id),
    status VARCHAR(30)
);

CREATE TABLE questions (
    id BIGSERIAL PRIMARY KEY,
    test_id BIGINT REFERENCES tests(id) ON DELETE CASCADE,
    question_type VARCHAR(50),
    prompt TEXT,
    options JSONB,
    answer TEXT
);

CREATE TABLE user_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    skill VARCHAR(50),
    progress_percent INTEGER DEFAULT 0,
    streak_days INTEGER DEFAULT 0
);

CREATE TABLE saved_words (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    word_id BIGINT REFERENCES words(id) ON DELETE CASCADE,
    status VARCHAR(30) DEFAULT 'saved'
);

CREATE TABLE flashcards (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    word_id BIGINT REFERENCES words(id) ON DELETE CASCADE,
    next_review_at TIMESTAMP,
    ease_factor DECIMAL(4,2) DEFAULT 2.50
);

CREATE TABLE feedback (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    issue_type VARCHAR(50),
    message TEXT,
    page_name VARCHAR(120),
    screenshot_url TEXT,
    status VARCHAR(30) DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE courses (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    teacher_id BIGINT,
    is_premium BOOLEAN DEFAULT FALSE
);

CREATE TABLE teachers (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    bio TEXT,
    rating DECIMAL(3,2)
);

ALTER TABLE courses ADD CONSTRAINT fk_courses_teacher FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE SET NULL;

CREATE TABLE challenges (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    reward_coins INTEGER DEFAULT 0,
    starts_at TIMESTAMP,
    ends_at TIMESTAMP
);

CREATE TABLE leaderboard (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    week_start DATE NOT NULL,
    points INTEGER DEFAULT 0,
    rank_position INTEGER
);
