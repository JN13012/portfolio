-- Sentry's free questions (server/assistant/), counted apart from the Lab so neither can use up the other.
-- No question, answer or clear IP is ever stored: an HMAC of the IP with a daily key, and counters; rows live 48 h at most.
CREATE TABLE assistant_ip_usage (
  ip_hash TEXT NOT NULL,
  hour INTEGER NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (ip_hash, hour)
);
CREATE INDEX assistant_ip_usage_hour ON assistant_ip_usage (hour);

CREATE TABLE assistant_budget_hours (
  hour INTEGER PRIMARY KEY,
  neurons REAL NOT NULL
);
