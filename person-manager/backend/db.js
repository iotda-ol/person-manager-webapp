// db.js — SQLite setup via better-sqlite3
const Database = require("better-sqlite3");
const path = require("path");

const DB_PATH = path.join(__dirname, "persons.db");
const db = new Database(DB_PATH);

// Enable WAL for better concurrent read perf
db.pragma("journal_mode = WAL");

// ── Schema ─────────────────────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS persons (
    person_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name  TEXT    NOT NULL DEFAULT '',
    last_name   TEXT    NOT NULL DEFAULT '',
    street_no   INTEGER NOT NULL DEFAULT 0,
    street_name TEXT    NOT NULL DEFAULT '',
    city        TEXT    NOT NULL DEFAULT '',
    state       TEXT    NOT NULL DEFAULT '',
    zip_code    INTEGER NOT NULL DEFAULT 0,
    phone       TEXT    NOT NULL DEFAULT '',
    salary      REAL    NOT NULL DEFAULT 0.0,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now','localtime'))
  );
`);

// ── Seed with sample data if empty ─────────────────────────────────────────
const count = db.prepare("SELECT COUNT(*) as n FROM persons").get().n;
if (count === 0) {
  const firsts  = ["Henry","Sue","Mark","Alice","Bob","Carol","Diana","James","Linda","Tom"];
  const lasts   = ["Willis","James","Kimmel","Johnson","Smith","Brown","Davis","Wilson","Moore","Taylor"];
  const streets = ["Main St","Oak Ave","Pine Rd","Hill Dr","Lake Ln","Elm Blvd","Cedar Way","Maple Dr"];
  const cities  = ["Houston","Austin","Dallas","San Antonio","El Paso","Fort Worth","Arlington","Plano"];
  const states  = ["TX","CA","FL","NY","IL","WA","CO","GA"];

  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

  const insert = db.prepare(`
    INSERT INTO persons (first_name, last_name, street_no, street_name, city, state, zip_code, phone, salary)
    VALUES (@first_name, @last_name, @street_no, @street_name, @city, @state, @zip_code, @phone, @salary)
  `);

  const seedMany = db.transaction(() => {
    for (let i = 0; i < 12; i++) {
      insert.run({
        first_name:  rand(firsts),
        last_name:   rand(lasts),
        street_no:   randInt(1, 9999),
        street_name: rand(streets),
        city:        rand(cities),
        state:       rand(states),
        zip_code:    randInt(10000, 99999),
        phone:       String(randInt(2100000000, 9999999999)),
        salary:      Math.round(randInt(30000, 120000) * 100) / 100,
      });
    }
  });
  seedMany();
  console.log("✅ Seeded 12 sample persons");
}

module.exports = db;
