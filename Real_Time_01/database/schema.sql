-- =====================================================================
-- Real-Time Enterprise Employee Portal — Table Creation Script
-- Run this once against your PostgreSQL database, BEFORE starting the
-- backend. Example:  psql -U postgres -d employee_portal -f schema.sql
-- =====================================================================

-- 1. ADMIN TABLE
CREATE TABLE IF NOT EXISTS admin (
    id          SERIAL PRIMARY KEY,
    username    VARCHAR(50) UNIQUE NOT NULL,
    email       VARCHAR(100) UNIQUE,
    password    VARCHAR(255) NOT NULL,   -- bcrypt hash, never plain text
    role        VARCHAR(20) DEFAULT 'admin',
    created_at  TIMESTAMP DEFAULT NOW()
);

-- 2. EMPLOYEES TABLE
CREATE TABLE IF NOT EXISTS employees (
    id          SERIAL PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,   -- e.g. EMP001
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(100) UNIQUE NOT NULL,
    password    VARCHAR(255) NOT NULL,         -- bcrypt hash
    department  VARCHAR(50),
    salary      NUMERIC(10, 2),
    status      VARCHAR(20) DEFAULT 'active',  -- active / inactive / on-leave
    last_login  TIMESTAMP,
    created_at  TIMESTAMP DEFAULT NOW()
);

-- 3. MESSAGES TABLE — powers the real-time admin ping / employee reply feature.
--    A ping = row with parent_message_id NULL. A reply = row whose
--    parent_message_id points back at the ping it answers.
CREATE TABLE IF NOT EXISTS messages (
    id                 SERIAL PRIMARY KEY,
    sender_type        VARCHAR(10) NOT NULL CHECK (sender_type IN ('admin', 'employee')),
    sender_id          INTEGER NOT NULL,
    receiver_type      VARCHAR(10) NOT NULL CHECK (receiver_type IN ('admin', 'employee')),
    receiver_id        INTEGER NOT NULL,
    message            TEXT NOT NULL,
    parent_message_id  INTEGER REFERENCES messages(id) ON DELETE SET NULL,
    is_read            BOOLEAN DEFAULT FALSE,
    created_at         TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_messages_thread ON messages (sender_id, receiver_id, created_at);
CREATE INDEX IF NOT EXISTS idx_messages_parent ON messages (parent_message_id);

-- 4. NOTIFICATIONS TABLE — one-way system events (status change, salary update etc.)
CREATE TABLE IF NOT EXISTS notifications (
    id           SERIAL PRIMARY KEY,
    employee_id  INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    title        VARCHAR(150) NOT NULL,
    body         TEXT,
    is_read      BOOLEAN DEFAULT FALSE,
    created_at   TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_employee ON notifications (employee_id, created_at);
