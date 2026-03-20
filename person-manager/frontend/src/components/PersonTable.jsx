// src/components/PersonTable.jsx
import { useState } from "react";

const COLS = [
  { key: "person_id",  label: "ID",           sortable: true,  width: 70 },
  { key: "first_name", label: "First",         sortable: true,  width: 110 },
  { key: "last_name",  label: "Last",          sortable: true,  width: 110 },
  { key: "address",    label: "Address",       sortable: false, width: 180 },
  { key: "city",       label: "City",          sortable: true,  width: 120 },
  { key: "state",      label: "St",            sortable: true,  width: 50 },
  { key: "phone",      label: "Phone",         sortable: false, width: 140 },
  { key: "salary",     label: "Salary",        sortable: true,  width: 110, align: "right" },
  { key: "created_at", label: "Created",       sortable: true,  width: 130 },
  { key: "_actions",   label: "",              sortable: false, width: 100 },
];

export default function PersonTable({
  persons, sort, order, toggleSort,
  page, pages, total, onPageChange,
  onEdit, onDelete, loading,
}) {
  const [confirmId, setConfirmId] = useState(null);

  const SortIcon = ({ col }) => {
    if (sort !== col) return <span style={{ color: "#D1D5DB", marginLeft: 4 }}>↕</span>;
    return <span style={{ color: "#2563EB", marginLeft: 4 }}>{order === "asc" ? "↑" : "↓"}</span>;
  };

  const fmtDate = (s) => {
    if (!s) return "—";
    return new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
  };

  const handleDelete = (id) => {
    if (confirmId === id) {
      onDelete(id);
      setConfirmId(null);
    } else {
      setConfirmId(id);
      setTimeout(() => setConfirmId(null), 3000);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Table */}
      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              {COLS.map(({ key, label, sortable, width, align }) => (
                <th
                  key={key}
                  style={{
                    ...styles.th,
                    width,
                    cursor: sortable ? "pointer" : "default",
                    textAlign: align || "left",
                    userSelect: "none",
                  }}
                  onClick={() => sortable && toggleSort(key)}
                >
                  {label}
                  {sortable && <SortIcon col={key} />}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={COLS.length} style={styles.emptyCell}>
                <div style={styles.loadingRow}>Loading…</div>
              </td></tr>
            ) : persons.length === 0 ? (
              <tr><td colSpan={COLS.length} style={styles.emptyCell}>
                <div style={styles.emptyState}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>👥</div>
                  <div style={{ fontWeight: 600, color: "#374151" }}>No people found</div>
                  <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 4 }}>Try a different search or add someone new</div>
                </div>
              </td></tr>
            ) : (
              persons.map((p, i) => (
                <tr
                  key={p.person_id}
                  style={{
                    ...styles.row,
                    background: i % 2 === 0 ? "#fff" : "#FAFAF8",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#EFF6FF"}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#FAFAF8"}
                >
                  <td style={styles.td}>
                    <span style={styles.idBadge}>#{p.person_id}</span>
                  </td>
                  <td style={{ ...styles.td, fontWeight: 600 }}>{p.first_name}</td>
                  <td style={{ ...styles.td, fontWeight: 600 }}>{p.last_name}</td>
                  <td style={{ ...styles.td, color: "#6B7280", fontSize: 13 }}>
                    {p.street_no} {p.street_name}
                  </td>
                  <td style={styles.td}>{p.city}</td>
                  <td style={{ ...styles.td, color: "#6B7280" }}>
                    <span style={styles.stateBadge}>{p.state}</span>
                  </td>
                  <td style={{ ...styles.td, fontSize: 13, color: "#4B5563", fontFamily: "monospace" }}>
                    {p.phone_formatted}
                  </td>
                  <td style={{ ...styles.td, textAlign: "right", fontWeight: 700, color: "#16A34A" }}>
                    {p.salary_formatted}
                  </td>
                  <td style={{ ...styles.td, fontSize: 12, color: "#9CA3AF" }}>
                    {fmtDate(p.created_at)}
                  </td>
                  <td style={{ ...styles.td, textAlign: "right" }}>
                    <button
                      style={styles.editBtn}
                      onClick={() => onEdit(p)}
                      title="Edit"
                    >Edit</button>
                    <button
                      style={{
                        ...styles.delBtn,
                        background: confirmId === p.person_id ? "#DC2626" : "#FEF2F2",
                        color:      confirmId === p.person_id ? "#fff"    : "#DC2626",
                      }}
                      onClick={() => handleDelete(p.person_id)}
                      title={confirmId === p.person_id ? "Click again to confirm" : "Delete"}
                    >
                      {confirmId === p.person_id ? "Sure?" : "Del"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={styles.pagination}>
        <span style={styles.pageInfo}>
          {total} {total === 1 ? "person" : "people"}
          {pages > 1 ? ` · page ${page} of ${pages}` : ""}
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          <button
            style={{ ...styles.pageBtn, opacity: page <= 1 ? 0.4 : 1 }}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >← Prev</button>
          {Array.from({ length: Math.min(pages, 7) }, (_, i) => {
            const p = i + 1;
            return (
              <button
                key={p}
                style={{
                  ...styles.pageBtn,
                  background: page === p ? "#2563EB" : "#fff",
                  color:      page === p ? "#fff"    : "#374151",
                  borderColor: page === p ? "#2563EB" : "#E5E7EB",
                  fontWeight:  page === p ? 700 : 400,
                }}
                onClick={() => onPageChange(p)}
              >{p}</button>
            );
          })}
          <button
            style={{ ...styles.pageBtn, opacity: page >= pages ? 0.4 : 1 }}
            disabled={page >= pages}
            onClick={() => onPageChange(page + 1)}
          >Next →</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper:  { background: "#fff", borderRadius: 14, border: "1px solid #F3F4F6", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
  tableWrap: { overflowX: "auto" },
  table:    { width: "100%", borderCollapse: "collapse", fontSize: 14, fontFamily: "'DM Sans', sans-serif" },
  headerRow:{ background: "#F8F7F4", borderBottom: "2px solid #E5E7EB" },
  th:       { padding: "12px 14px", fontWeight: 700, fontSize: 12, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" },
  row:      { transition: "background 0.1s", borderBottom: "1px solid #F3F4F6" },
  td:       { padding: "11px 14px", color: "#111827", whiteSpace: "nowrap" },
  idBadge:  { background: "#EFF6FF", color: "#1D4ED8", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 6 },
  stateBadge:{ background: "#F3F4F6", color: "#374151", fontSize: 12, fontWeight: 600, padding: "2px 7px", borderRadius: 5 },
  editBtn:  { fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 6, border: "1px solid #DBEAFE", background: "#EFF6FF", color: "#2563EB", cursor: "pointer", marginRight: 5 },
  delBtn:   { fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 6, border: "none", cursor: "pointer", transition: "all 0.15s" },
  emptyCell:{ textAlign: "center", padding: "48px 0" },
  emptyState:{ display: "flex", flexDirection: "column", alignItems: "center" },
  loadingRow:{ color: "#9CA3AF", fontSize: 14 },
  pagination:{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #F3F4F6", background: "#FAFAF8" },
  pageInfo: { fontSize: 13, color: "#6B7280" },
  pageBtn:  { fontSize: 13, padding: "5px 12px", borderRadius: 7, border: "1px solid #E5E7EB", background: "#fff", color: "#374151", cursor: "pointer" },
};
