// server.js — Person Manager REST API
const express = require("express");
const cors    = require("cors");
const db      = require("./db");

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ── Helpers ────────────────────────────────────────────────────────────────
const formatPhone = (p) => {
  const s = String(p).replace(/\D/g, "");
  if (s.length === 10) return `(${s.slice(0,3)}) ${s.slice(3,6)}-${s.slice(6)}`;
  if (s.length === 11) return `+${s[0]} (${s.slice(1,4)}) ${s.slice(4,7)}-${s.slice(7)}`;
  return p;
};

const toRow = (r) => ({
  ...r,
  phone_formatted: formatPhone(r.phone),
  salary_formatted: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(r.salary),
});

// ── GET /api/persons  (+ search + sort + pagination) ──────────────────────
app.get("/api/persons", (req, res) => {
  const {
    q = "",
    sort = "person_id",
    order = "asc",
    page = 1,
    limit = 20,
  } = req.query;

  const allowed = ["person_id","first_name","last_name","city","state","salary","created_at"];
  const col     = allowed.includes(sort) ? sort : "person_id";
  const dir     = order === "desc" ? "DESC" : "ASC";
  const offset  = (parseInt(page) - 1) * parseInt(limit);
  const like    = `%${q}%`;

  const where = `
    WHERE first_name LIKE @q OR last_name LIKE @q
       OR city LIKE @q OR state LIKE @q
       OR (first_name || ' ' || last_name) LIKE @q
  `;

  const rows = db.prepare(`
    SELECT * FROM persons ${where}
    ORDER BY ${col} ${dir}
    LIMIT @limit OFFSET @offset
  `).all({ q: like, limit: parseInt(limit), offset });

  const total = db.prepare(`SELECT COUNT(*) as n FROM persons ${where}`).get({ q: like }).n;

  // aggregate stats
  const stats = db.prepare(`
    SELECT
      COUNT(*) as total,
      ROUND(AVG(salary),2) as avg_salary,
      MAX(salary) as max_salary,
      MIN(salary) as min_salary,
      COUNT(DISTINCT state) as state_count
    FROM persons
  `).get();

  res.json({
    data:  rows.map(toRow),
    total,
    page:  parseInt(page),
    limit: parseInt(limit),
    pages: Math.ceil(total / parseInt(limit)),
    stats,
  });
});

// ── GET /api/persons/:id ───────────────────────────────────────────────────
app.get("/api/persons/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM persons WHERE person_id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Person not found" });
  res.json(toRow(row));
});

// ── POST /api/persons ─────────────────────────────────────────────────────
app.post("/api/persons", (req, res) => {
  const { first_name, last_name, street_no, street_name, city, state, zip_code, phone, salary } = req.body;

  if (!first_name && !last_name) {
    return res.status(400).json({ error: "At least first or last name is required" });
  }

  const result = db.prepare(`
    INSERT INTO persons (first_name, last_name, street_no, street_name, city, state, zip_code, phone, salary)
    VALUES (@first_name, @last_name, @street_no, @street_name, @city, @state, @zip_code, @phone, @salary)
  `).run({
    first_name:  first_name  || "",
    last_name:   last_name   || "",
    street_no:   parseInt(street_no)  || 0,
    street_name: street_name || "",
    city:        city        || "",
    state:       state       || "",
    zip_code:    parseInt(zip_code)   || 0,
    phone:       String(phone || ""),
    salary:      parseFloat(salary)   || 0,
  });

  const created = db.prepare("SELECT * FROM persons WHERE person_id = ?").get(result.lastInsertRowid);
  res.status(201).json(toRow(created));
});

// ── PUT /api/persons/:id ──────────────────────────────────────────────────
app.put("/api/persons/:id", (req, res) => {
  const existing = db.prepare("SELECT * FROM persons WHERE person_id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Person not found" });

  const { first_name, last_name, street_no, street_name, city, state, zip_code, phone, salary } = req.body;

  db.prepare(`
    UPDATE persons SET
      first_name  = @first_name,
      last_name   = @last_name,
      street_no   = @street_no,
      street_name = @street_name,
      city        = @city,
      state       = @state,
      zip_code    = @zip_code,
      phone       = @phone,
      salary      = @salary
    WHERE person_id = @person_id
  `).run({
    person_id:   parseInt(req.params.id),
    first_name:  first_name  ?? existing.first_name,
    last_name:   last_name   ?? existing.last_name,
    street_no:   parseInt(street_no)  ?? existing.street_no,
    street_name: street_name ?? existing.street_name,
    city:        city        ?? existing.city,
    state:       state       ?? existing.state,
    zip_code:    parseInt(zip_code)   ?? existing.zip_code,
    phone:       String(phone ?? existing.phone),
    salary:      parseFloat(salary)   ?? existing.salary,
  });

  const updated = db.prepare("SELECT * FROM persons WHERE person_id = ?").get(req.params.id);
  res.json(toRow(updated));
});

// ── DELETE /api/persons/:id ───────────────────────────────────────────────
app.delete("/api/persons/:id", (req, res) => {
  const existing = db.prepare("SELECT * FROM persons WHERE person_id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Person not found" });
  db.prepare("DELETE FROM persons WHERE person_id = ?").run(req.params.id);
  res.json({ message: `Deleted person ${req.params.id}`, deleted: toRow(existing) });
});

// ── POST /api/persons/random ──────────────────────────────────────────────
app.post("/api/persons/random", (req, res) => {
  const firsts  = ["Henry","Sue","Mark","Alice","Bob","Carol","Diana","James","Linda","Tom","Kevin","Sara"];
  const lasts   = ["Willis","James","Kimmel","Johnson","Smith","Brown","Davis","Wilson","Moore","Taylor"];
  const streets = ["Main St","Oak Ave","Pine Rd","Hill Dr","Lake Ln","Elm Blvd","Cedar Way","Maple Dr"];
  const cities  = ["Houston","Austin","Dallas","San Antonio","El Paso","Fort Worth","Arlington","Plano"];
  const states  = ["TX","CA","FL","NY","IL","WA","CO","GA"];

  const rand    = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

  const result = db.prepare(`
    INSERT INTO persons (first_name, last_name, street_no, street_name, city, state, zip_code, phone, salary)
    VALUES (@first_name, @last_name, @street_no, @street_name, @city, @state, @zip_code, @phone, @salary)
  `).run({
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

  const created = db.prepare("SELECT * FROM persons WHERE person_id = ?").get(result.lastInsertRowid);
  res.status(201).json(toRow(created));
});

// ── Health check ──────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`\n🚀  Person Manager API running at http://localhost:${PORT}`);
  console.log(`   GET  /api/persons         — list all (search, sort, paginate)`);
  console.log(`   POST /api/persons         — create`);
  console.log(`   POST /api/persons/random  — create random`);
  console.log(`   GET  /api/persons/:id     — get one`);
  console.log(`   PUT  /api/persons/:id     — update`);
  console.log(`   DELETE /api/persons/:id  — delete\n`);
});
