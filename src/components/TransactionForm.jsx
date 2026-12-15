import { useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES, todayISO } from "../utils/finance.js";

export default function TransactionForm({ initialValue, onSave, onClose }) {
  const [form, setForm] = useState(initialValue || {
    title: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: todayISO(),
    description: "",
  });
  const [error, setError] = useState("");

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.title.trim()) return setError("Enter a transaction title.");
    if (!Number.isFinite(amount) || amount <= 0) return setError("Amount must be greater than zero.");
    if (!form.date || form.date > todayISO()) return setError("Choose a valid date (today or earlier).");
    setError("");
    onSave({ ...form, title: form.title.trim(), description: form.description.trim(), amount });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="transaction-modal-title">
        <div className="modal-heading">
          <div><span className="eyebrow">YOUR MONEY, YOUR WAY</span><h2 id="transaction-modal-title">{initialValue ? "Edit transaction" : "Add transaction"}</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close form"><X size={20} /></button>
        </div>
        <form className="form-grid" onSubmit={submit}>
          <label className="field field-full"><span>Transaction type</span><div className="segmented-control">
            {["expense", "income"].map((type) => <button key={type} type="button" className={form.type === type ? "selected" : ""} onClick={() => setForm((current) => ({ ...current, type }))}>{type === "expense" ? "Expense" : "Income"}</button>)}
          </div></label>
          <label className="field field-full"><span>Title</span><input name="title" value={form.title} onChange={update} placeholder="e.g. Lunch at canteen" maxLength="60" required /></label>
          <label className="field"><span>Amount (₹)</span><input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={update} placeholder="0.00" required /></label>
          <label className="field"><span>Date</span><input name="date" type="date" max={todayISO()} value={form.date} onChange={update} required /></label>
          <label className="field field-full"><span>Category</span><select name="category" value={form.category} onChange={update}>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="field field-full"><span>Description <em>Optional</em></span><textarea name="description" value={form.description} onChange={update} placeholder="Add a note to remember what this was for..." maxLength="180" rows="3" /></label>
          {error && <p className="form-error field-full" role="alert">{error}</p>}
          <div className="modal-actions field-full"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">{initialValue ? "Save changes" : "Add transaction"}</button></div>
        </form>
      </section>
    </div>
  );
}
