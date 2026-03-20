// src/components/PersonModal.jsx
import { useState, useEffect } from "react";

const EMPTY = {
  first_name: "", last_name: "", street_no: "", street_name: "",
  city: "", state: "", zip_code: "", phone: "", salary: "",
};

export default function PersonModal({ person, onSave, onClose }) {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (person) {
      setForm({
        first_name:  person.first_name  || "",
        last_name:   person.last_name   || "",
        street_no:   person.street_no   || "",
        street_name: person.street_name || "",
        city:        person.city        || "",
        state:       person.state       || "",
        zip_code:    person.zip_code    || "",
        phone:       person.phone       || "",
        salary:      person.salary      || "",
      });
    } else {
      setForm(EMPTY);
    }
  }, [person]);

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.first_name.trim() && !form.last_name.trim())
      e.first_name = "First or last name required";
    if (form.salary && isNaN(Number(form.salary)))
      e.salary = "Must be a number";
    if (form.street_no && isNaN(Number(form.street_no)))
      e.street_no = "Must be a number";
    if (form.zip_code && isNaN(Number(form.zip_code)))
      e.zip_code = "Must be a number";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      await onSave({
        ...form,
        street_no: Number(form.street_no) || 0,
        zip_code:  Number(form.zip_code)  || 0,
        salary:    Number(form.salary)    || 0,
      });
      onClose();
    } catch (err) {
      setErrors({ _global: err.message });
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    [
      { key: "first_name",  label: "First Name",   type: "text",   half: true },
      { key: "last_name",   label: "Last Name",    type: "text",   half: true },
    ],
    [
      { key: "street_no",   label: "Street No",    type: "text",   third: true },
      { key: "street_name", label: "Street Name",  type: "text",   twoThird: true },
    ],
    [
      { key: "city",        label: "City",         type: "text",   half: true },
      { key: "state",       label: "State",        type: "text",   small: true, maxLength: 2 },
      { key: "zip_code",    label: "ZIP",          type: "text",   small: true },
    ],
    [
      { key: "phone",       label: "Phone",        type: "text",   half: true },
      { key: "salary",      label: "Salary ($)",   type: "text",   half: true },
    ],
  ];

  return (
    <div style={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal}>
        {/* Header */}
        <div style={styles.modalHeader}>
          <div>
            <div style={styles.modalTitle}>
              {person ? "✏️  Edit Person" : "＋  Add Person"}
            </div>
            {person && (
              <div style={styles.modalSubtitle}>ID #{person.person_id}</div>
            )}
          </div>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {errors._global && (
            <div style={styles.globalError}>{errors._global}</div>
          )}

          {fields.map((row, ri) => (
            <div key={ri} style={styles.fieldRow}>
              {row.map(({ key, label, type, half, third, twoThird, small, maxLength }) => {
                const width = half ? "48%" : third ? "28%" : twoThird ? "68%" : small ? "22%" : "100%";
                return (
                  <div key={key} style={{ ...styles.fieldGroup, width }}>
                    <label style={styles.label}>{label}</label>
                    <input
                      type={type}
                      value={form[key]}
                      onChange={e => set(key, e.target.value)}
                      maxLength={maxLength}
                      style={{
                        ...styles.input,
                        borderColor: errors[key] ? "#EF4444" : "#E5E7EB",
                      }}
                      placeholder={
                        key === "salary" ? "e.g. 75000" :
                        key === "phone"  ? "e.g. 8325551234" :
                        key === "state"  ? "TX" : ""
                      }
                    />
                    {errors[key] && <span style={styles.fieldError}>{errors[key]}</span>}
                  </div>
                );
              })}
            </div>
          ))}

          <div style={styles.modalActions}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" disabled={saving} style={styles.saveBtn}>
              {saving ? "Saving…" : person ? "Save Changes" : "Add Person"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 100, padding: "1rem",
  },
  modal: {
    background: "#fff", borderRadius: 16, width: "100%", maxWidth: 560,
    boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden",
  },
  modalHeader: {
    background: "linear-gradient(135deg, #1e3a5f 0%, #2563EB 100%)",
    padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start",
  },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" },
  modalSubtitle: { color: "#93C5FD", fontSize: 13, marginTop: 3, fontFamily: "'DM Sans', sans-serif" },
  closeBtn: {
    background: "rgba(255,255,255,0.15)", border: "none", color: "#fff",
    width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 14,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  form: { padding: "20px 24px 24px" },
  globalError: {
    background: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626",
    padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 13,
  },
  fieldRow: { display: "flex", gap: 12, marginBottom: 14, flexWrap: "wrap" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: 4 },
  label: { fontSize: 12, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em" },
  input: {
    padding: "9px 12px", borderRadius: 8, border: "1.5px solid #E5E7EB",
    fontSize: 14, color: "#111827", outline: "none", fontFamily: "'DM Sans', sans-serif",
    transition: "border-color 0.15s",
  },
  fieldError: { fontSize: 11, color: "#EF4444", marginTop: 2 },
  modalActions: { display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 },
  cancelBtn: {
    padding: "9px 20px", borderRadius: 8, border: "1.5px solid #E5E7EB",
    background: "#fff", color: "#6B7280", fontSize: 14, fontWeight: 600,
    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
  },
  saveBtn: {
    padding: "9px 24px", borderRadius: 8, border: "none",
    background: "linear-gradient(135deg, #1e3a5f, #2563EB)",
    color: "#fff", fontSize: 14, fontWeight: 700,
    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
  },
};
