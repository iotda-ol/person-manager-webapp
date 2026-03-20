# 👤 Person Manager Web App

A full-stack web application for managing people and contacts — built for speed, simplicity, and scale.

---

## 🚀 Features

- Create, read, update, and delete person records
- Search and filter contacts
- Responsive UI for desktop and mobile
- RESTful API backend
- Persistent data storage

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Node.js / Express |
| Database | MongoDB / PostgreSQL |
| Styling | TailwindCSS / CSS Modules |
| Package Manager | npm |

> Update this table to match your actual stack.

---

## 📁 Project Structure

```
person-manager-webapp/
├── frontend/         # React client app
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/          # Express API server
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm v9+
- A running database instance (MongoDB or PostgreSQL)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/person-manager-webapp.git
cd person-manager-webapp
```

### 2. Install dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_secret_key
```

Create a `.env` file in the `frontend/` directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

### 4. Run the app

```bash
# Start backend (from /backend)
npm run dev

# Start frontend (from /frontend)
npm start
```

The app will be available at `http://localhost:3000`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/persons` | Get all persons |
| `GET` | `/api/persons/:id` | Get a single person |
| `POST` | `/api/persons` | Create a new person |
| `PUT` | `/api/persons/:id` | Update a person |
| `DELETE` | `/api/persons/:id` | Delete a person |

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

---

## 🚢 Deployment

### Build for production

```bash
cd frontend
npm run build
```

The static files will be in `frontend/build/`. Serve them with your backend or deploy to a CDN (Netlify, Vercel, etc.).

### Environment notes

- Set `NODE_ENV=production` in your hosting environment
- Make sure all `.env` variables are configured on the server
- Never commit `.env` files — they are excluded via `.gitignore`

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 📬 Contact

Made by **maxpc** — feel free to open an issue or reach out via GitHub.
