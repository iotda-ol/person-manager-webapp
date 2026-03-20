// src/App.jsx — Person Manager Web App
import { useState } from "react";
import { usePersons } from "./hooks/usePersons";
import StatsBar from "./components/StatsBar";
import PersonTable from "./components/PersonTable";
import PersonModal from "./components/PersonModal";

export default function App() {
  const {
    persons, stats, total, pages, loading, error,
    query, setQuery, sort, order, toggleSort,
    page, setPage,
    create, update, remove, addRandom,
  } = usePersons();

  const [modal, setModal]       = useState(null); // null | "add" | person object
  const [toast,  setToast]      = useState(null);
  const [adding, setAdding]     = useState(false);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (data) => {
    if (modal === "add") {
      await create(data);
      showToast("Person added successfully");
    } else {
      await update(modal.person_id, data);
      showToast("Person updated");
    }
  };

  const handleDelete = async (id) => {
    await remove(id);
    showToast("Person deleted", "warning");
  };

  const handleRandom = async () => {
    setAdding(true);
    try {
      await addRandom();
      showToast("Random person added");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div style={styles.root}>
      {/* Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap"
        rel="stylesheet"
      />

      {/* ── Sidebar ────────────────────────────── */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>👥</div>
          <div>
            <div style={styles.logoTitle}>PersonDB</div>
            <div style={styles.logoSub}>Manager v1.0</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <div style={styles.navItem}>
            <span>🏠</span> Dashboard
          </div>
          <div style={{ ...styles.navItem, ...styles.navActive }}>
            <span>👤</span> People
          </div>
        </nav>

        <div style={styles.sidebarFooter}>
          <div style={styles.apiStatus}>
            <span style={styles.dot} />
            API · localhost:3001
          </div>
          <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4 }}>
            SQLite · {total} records
          </div>
        </div>
      </aside>

      {/* ── Main ───────────────────────────────── */}
      <main style={styles.main}>
        {/* Header */}
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>People</h1>
            <p style={styles.subheading}>Manage your person records</p>
          </div>
          <div style={styles.headerActions}>
            <button
              style={styles.secondaryBtn}
              onClick={handleRandom}
              disabled={adding}
            >
              {adding ? "Adding…" : "⚡ Random"}
            </button>
            <button style={styles.primaryBtn} onClick={() => setModal("add")}>
              ＋ Add Person
            </button>
          </div>
        </header>

        {/* Error banner */}
        {error && (
          <div style={styles.errorBanner}>
            ⚠️ {error} — Is the backend running on port 3001?
          </div>
        )}

        {/* Stats */}
        <StatsBar stats={stats} total={total} />

        {/* Search toolbar */}
        <div style={styles.toolbar}>
          <div style={styles.searchWrap}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              style={styles.searchInput}
              type="text"
              placeholder="Search by name, city, state…"
              value={query}
              onChange={e => { setQuery(e.target.value); setPage(1); }}
            />
            {query && (
              <button style={styles.clearSearch} onClick={() => setQuery("")}>✕</button>
            )}
          </div>
          <div style={styles.resultCount}>
            {loading ? "Loading…" : `${total} result${total !== 1 ? "s" : ""}`}
          </div>
        </div>

        {/* Table */}
        <PersonTable
          persons={persons}
          sort={sort} order={order} toggleSort={toggleSort}
          page={page} pages={pages} total={total}
          onPageChange={setPage}
          onEdit={p => setModal(p)}
          onDelete={handleDelete}
          loading={loading}
        />
      </main>

      {/* ── Modal ──────────────────────────────── */}
      {modal && (
        <PersonModal
          person={modal === "add" ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* ── Toast ──────────────────────────────── */}
      {toast && (
        <div style={{
          ...styles.toast,
          background: toast.type === "warning" ? "#FEF3C7" : "#ECFDF5",
          color:      toast.type === "warning" ? "#92400E" : "#065F46",
          borderColor:toast.type === "warning" ? "#FCD34D" : "#6EE7B7",
        }}>
          {toast.type === "warning" ? "🗑️" : "✅"} {toast.msg}
        </div>
      )}
    </div>
  );
}

const styles = {
  root: {
    display: "flex", minHeight: "100vh",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    background: "#F5F4F0", color: "#111827",
  },

  // Sidebar
  sidebar: {
    width: 220, background: "#111827", display: "flex",
    flexDirection: "column", padding: "24px 0", flexShrink: 0,
    position: "sticky", top: 0, height: "100vh",
  },
  logo: { display: "flex", alignItems: "center", gap: 12, padding: "0 20px 28px" },
  logoIcon: { fontSize: 28 },
  logoTitle: { color: "#fff", fontWeight: 800, fontSize: 17, letterSpacing: "-0.02em" },
  logoSub:   { color: "#4B5563", fontSize: 11 },
  nav:       { flex: 1 },
  navItem: {
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 20px", color: "#6B7280", fontSize: 14, fontWeight: 500,
    cursor: "pointer", transition: "all 0.15s",
  },
  navActive: {
    background: "#1F2937", color: "#fff",
    borderLeft: "3px solid #2563EB",
  },
  sidebarFooter: { padding: "20px", borderTop: "1px solid #1F2937" },
  apiStatus: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#9CA3AF" },
  dot: { width: 7, height: 7, borderRadius: "50%", background: "#22C55E", display: "inline-block" },

  // Main
  main: { flex: 1, padding: "32px 36px", maxWidth: 1200, overflowX: "hidden" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  heading: { fontSize: 28, fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-0.03em" },
  subheading:{ fontSize: 14, color: "#6B7280", margin: "4px 0 0" },
  headerActions: { display: "flex", gap: 10 },

  primaryBtn: {
    padding: "10px 20px", borderRadius: 9, border: "none",
    background: "linear-gradient(135deg, #1e3a5f, #2563EB)",
    color: "#fff", fontWeight: 700, fontSize: 14,
    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
    boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
  },
  secondaryBtn: {
    padding: "10px 18px", borderRadius: 9, border: "1.5px solid #E5E7EB",
    background: "#fff", color: "#374151", fontWeight: 600, fontSize: 14,
    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
  },

  errorBanner: {
    background: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626",
    padding: "12px 16px", borderRadius: 10, marginBottom: 20, fontSize: 14,
  },

  toolbar: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    marginBottom: 14, gap: 12,
  },
  searchWrap: {
    display: "flex", alignItems: "center", gap: 8,
    background: "#fff", border: "1.5px solid #E5E7EB", borderRadius: 10,
    padding: "0 12px", flex: 1, maxWidth: 400,
  },
  searchIcon:  { fontSize: 16, color: "#9CA3AF" },
  searchInput: {
    border: "none", outline: "none", fontSize: 14, padding: "10px 0",
    color: "#111827", background: "transparent", flex: 1,
    fontFamily: "'DM Sans', sans-serif",
  },
  clearSearch: {
    border: "none", background: "none", color: "#9CA3AF",
    cursor: "pointer", fontSize: 13, padding: 0,
  },
  resultCount: { fontSize: 13, color: "#9CA3AF", whiteSpace: "nowrap" },

  // Toast
  toast: {
    position: "fixed", bottom: 28, right: 28,
    padding: "12px 20px", borderRadius: 10, border: "1px solid",
    fontSize: 14, fontWeight: 600, zIndex: 200,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    animation: "fadeIn 0.2s ease",
    fontFamily: "'DM Sans', sans-serif",
  },
};
