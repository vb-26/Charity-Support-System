-- ================================================
-- F4 Forever Four - PostgreSQL Database Schema
-- ================================================

-- Donations table
CREATE TABLE IF NOT EXISTS donations (
  id           SERIAL PRIMARY KEY,
  donor_name   VARCHAR(150) NOT NULL,
  email        VARCHAR(255) NOT NULL,
  amount       NUMERIC(10,2) NOT NULL CHECK (amount >= 100),
  program      VARCHAR(100) DEFAULT 'General Fund',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id           SERIAL PRIMARY KEY,
  name         VARCHAR(150) NOT NULL,
  email        VARCHAR(255) NOT NULL,
  message      TEXT NOT NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  replied      BOOLEAN DEFAULT FALSE
);

-- Newsletter subscribers (optional)
CREATE TABLE IF NOT EXISTS subscribers (
  id           SERIAL PRIMARY KEY,
  email        VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================================
-- Sample queries for backend integration
-- ================================================

-- Insert a donation
-- INSERT INTO donations (donor_name, email, amount, program)
-- VALUES ('Priya Ramesh', 'priya@example.com', 1000.00, 'Bridge Learning');

-- Get total donations
-- SELECT SUM(amount) AS total_raised FROM donations;

-- Get all messages not yet replied
-- SELECT * FROM contact_messages WHERE replied = FALSE ORDER BY created_at DESC;

-- Get donations by program
-- SELECT program, COUNT(*) AS count, SUM(amount) AS total
-- FROM donations GROUP BY program ORDER BY total DESC;
