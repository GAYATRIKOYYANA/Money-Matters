import { useEffect, useState } from "react";
import { X } from "lucide-react";

const blank = { name: "", category: "Shopping", date: new Date().toISOString().slice(0, 16), amount: "", type: "debit" };

export default function TransactionModal({ open, onClose, onSave, initialValue }) {
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(initialValue ? {
        ...initialValue,
        date: new Date(initialValue.date).toISOString().slice(0, 16),
        amount: Math.abs(Number(initialValue.amount)),
      } : blank);
      setError("");
    }
  }, [open, initialValue]);

  if (!open) return null;
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.amount || Number(form.amount) <= 0) {
      setError("Enter a transaction name and an amount greater than zero.");
      return;
    }
    setSaving(true);
    try {
      await onSave({
        name: form.name.trim(), category: form.category, date: new Date(form.date).toISOString(),
        type: form.type, amount: form.type === "debit" ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount)),
      });
      onClose();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="modal-card">
      <div className="modal-heading"><h2>{initialValue ? "Edit Transaction" : "Add Transaction"}</h2><button className="icon-button" onClick={onClose}><X size={20}/></button></div>
      <form onSubmit={submit} className="transaction-form">
        <label>Transaction name<input name="name" value={form.name} onChange={update} placeholder="e.g. Grocery shopping" autoFocus/></label>
        <div className="form-grid">
          <label>Category<select name="category" value={form.category} onChange={update}>{["Shopping","Service","Transfer","Food","Entertainment","Travel","Other"].map((item)=><option key={item}>{item}</option>)}</select></label>
          <label>Type<select name="type" value={form.type} onChange={update}><option value="debit">Debit</option><option value="credit">Credit</option></select></label>
        </div>
        <div className="form-grid">
          <label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={update} placeholder="0.00"/></label>
          <label>Date & time<input name="date" type="datetime-local" value={form.date} onChange={update}/></label>
        </div>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button submit-button" disabled={saving}>{saving ? "Saving..." : initialValue ? "Save Changes" : "Add Transaction"}</button>
      </form>
    </section>
  </div>;
}