# 👥 Person Manager — Full-Stack Web App

A full-stack web application built on `person.py` (Chapter 9 OOP).

## Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Frontend  | React 18 + custom hooks  |
| API       | Node.js + Express        |
| Database  | SQLite (better-sqlite3)  |
| Styling   | Inline CSS + DM Sans     |

---

## Project Structure

```
person-manager/
├── backend/
│   ├── server.js       ← Express REST API (all routes)
│   ├── db.js           ← SQLite setup + seed data
│   ├── persons.db      ← auto-created on first run
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── persons.js      ← fetch() API client
│   │   ├── hooks/
│   │   │   └── usePersons.js   ← data + state management
│   │   ├── components/
│   │   │   ├── StatsBar.jsx    ← 4 summary stat cards
│   │   │   ├── PersonTable.jsx ← sortable table + pagination
│   │   │   └── PersonModal.jsx ← Add / Edit form dialog
│   │   ├── App.jsx             ← root layout + sidebar
│   │   └── index.js
│   └── package.json
│
├── package.json        ← root scripts (run both at once)
└── README.md
```

---

## Quick Start

### 1. Install dependencies

```bash
# From the person-manager/ root:
npm run install:all

# Or manually:
cd backend  && npm install
cd frontend && npm install
```

### 2. Run both servers at once

```bash
# From person-manager/ root:
npm install          # installs concurrently
npm run dev          # starts API on :3001 + React on :3000
```

### 3. Or run separately

```bash
# Terminal 1 — API
cd backend
npm run dev          # nodemon hot-reload

# Terminal 2 — React
cd frontend
npm start
```

Open **http://localhost:3000** in your browser.

---

## REST API Reference

Base URL: `http://localhost:3001/api`

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/persons`            | List all (search, sort, paginate)    |
| GET    | `/persons/:id`        | Get one person                       |
| POST   | `/persons`            | Create new person                    |
| PUT    | `/persons/:id`        | Update person                        |
| DELETE | `/persons/:id`        | Delete person                        |
| POST   | `/persons/random`     | Add a random person                  |
| GET    | `/health`             | Health check                         |

### Query Parameters for GET /persons

| Param   | Default     | Description                              |
|---------|-------------|------------------------------------------|
| `q`     | `""`        | Search first/last name, city, state      |
| `sort`  | `person_id` | Sort column                              |
| `order` | `asc`       | `asc` or `desc`                          |
| `page`  | `1`         | Page number                              |
| `limit` | `15`        | Results per page                         |

### Example Requests

```bash
# Get all persons
curl http://localhost:3001/api/persons

# Search
curl "http://localhost:3001/api/persons?q=houston&sort=salary&order=desc"

# Create
curl -X POST http://localhost:3001/api/persons \
  -H "Content-Type: application/json" \
  -d '{"first_name":"John","last_name":"Doe","city":"Houston","state":"TX","salary":75000}'

# Update
curl -X PUT http://localhost:3001/api/persons/1 \
  -H "Content-Type: application/json" \
  -d '{"salary":85000}'

# Delete
curl -X DELETE http://localhost:3001/api/persons/1

# Random
curl -X POST http://localhost:3001/api/persons/random
```

---

## Features

- ✅ **CRUD** — Add, view, edit, delete people
- ✅ **Search** — Live debounced search across name/city/state
- ✅ **Sort** — Click any column header (toggles asc/desc)
- ✅ **Pagination** — 15 per page
- ✅ **Stats bar** — Total people, avg/top salary, unique states
- ✅ **Random person** — Mirrors `Person.create_random_person()`
- ✅ **SQLite** — Persists between sessions (`persons.db`)
- ✅ **Auto-seed** — 12 sample people on first run
- ✅ **Delete confirmation** — Double-click required to confirm

---

## Person Fields (from person.py)

| Field        | Type    | Python getter            |
|--------------|---------|--------------------------|
| person_id    | INTEGER | `get_person_id()`        |
| first_name   | TEXT    | `get_first_name()`       |
| last_name    | TEXT    | `get_last_name()`        |
| street_no    | INTEGER | `get_street_no()`        |
| street_name  | TEXT    | `get_street_name()`      |
| city         | TEXT    | `get_city()`             |
| state        | TEXT    | `get_state()`            |
| zip_code     | INTEGER | `get_zip_code()`         |
| phone        | TEXT    | `get_phone()`            |
| salary       | REAL    | `get_salary()`           |
| created_at   | TEXT    | `get_created_at()`       |

---

## Requirements

- Node.js 18+
- npm 9+
- No Python required (backend is pure Node/Express)
