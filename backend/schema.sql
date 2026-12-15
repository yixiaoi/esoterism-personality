CREATE TABLE IF NOT EXISTS submissions (
 id TEXT PRIMARY KEY,
 visitor TEXT NOT NULL,
 created_at INTEGER NOT NULL DEFAULT (unixepoch()),
 version TEXT NOT NULL,
 mode INTEGER NOT NULL CHECK(mode IN (1,2)),
 site TEXT NOT NULL CHECK(site IN ('github','cloudflare')),
 answers TEXT NOT NULL CHECK(json_valid(answers)),
 is_test INTEGER NOT NULL DEFAULT 0 CHECK(is_test IN (0,1)),
 result TEXT,
 score INTEGER
);
CREATE INDEX IF NOT EXISTS submissions_date ON submissions(version,created_at);
