import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Download, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES, formatDate, formatMoney } from "../utils/finance.js";

export default function Transactions({ transactions, onAdd, onEdit, onDelete, onExport }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("date-desc");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const filtered = useMemo(() => transactions.filter((item) => {
    const matchesSearch = `${item.title} ${item.description || ""} ${item.category}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (category === "all" || item.category === category) && (type === "all" || item.type === type) && (!from || item.date >= from) && (!to || item.date <= to);
  }).sort((a, b) => sort === "amount-asc" ? a.amount - b.amount : sort === "amount-desc" ? b.amount - a.amount : sort === "date-asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)), [transactions, search, category, type, sort, from, to]);

  return (
    <div className="page-content">
      <section className="page-title-row"><div><div className="eyebrow">YOUR MONEY, YOUR RECORD</div><h1>Transactions</h1><p>Search, filter, and manage all your money moves.</p></div><div className="page-actions"><button className="button button-outline" onClick={onExport}><Download size={17} /> Export CSV</button><button className="button button-primary" onClick={onAdd}><Plus size={18} /> Add transaction</button></div></section>
      <motion.section className="panel transaction-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.08 }}>
        <div className="filter-toolbar">
          <label className="search-field"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search transactions..." aria-label="Search transactions" /></label>
          <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by type"><option value="all">All types</option><option value="expense">Expenses</option><option value="income">Income</option></select>
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select>
          <label className="date-filter"><span>From</span><input type="date" value={from} max={to || undefined} onChange={(event) => setFrom(event.target.value)} /></label>
          <label className="date-filter"><span>To</span><input type="date" value={to} min={from || undefined} onChange={(event) => setTo(event.target.value)} /></label>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort transactions"><option value="date-desc">Newest first</option><option value="date-asc">Oldest first</option><option value="amount-desc">Amount: high to low</option><option value="amount-asc">Amount: low to high</option></select>
        </div>
        <div className="table-scroll"><table className="transactions-table"><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>TYPE</th><th>AMOUNT</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>
          {filtered.map((item, index) => <motion.tr key={item.id} layout initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18, delay: Math.min(index * 0.025, 0.2) }}><td><div className="table-title"><span className={`transaction-avatar small ${item.type}`}>{item.type === "income" ? <ArrowDown size={15} /> : item.title.slice(0, 1).toUpperCase()}</span><div><strong>{item.title}</strong><span>{item.description || "—"}</span></div></div></td><td><span className="category-pill">{item.category}</span></td><td>{formatDate(item.date)}</td><td><span className={`type-label ${item.type}`}>{item.type === "income" ? "Income" : "Expense"}</span></td><td className={`table-amount ${item.type}`}>{item.type === "income" ? "+" : "−"}{formatMoney(item.amount)}</td><td><div className="row-actions"><button className="icon-button" onClick={() => onEdit(item)} aria-label={`Edit ${item.title}`}><Pencil size={16} /></button><button className="icon-button delete-button" onClick={() => onDelete(item)} aria-label={`Delete ${item.title}`}><Trash2 size={16} /></button></div></td></motion.tr>)}
          {!filtered.length && <tr><td colSpan="6"><div className="empty-state table-empty">{transactions.length ? "No transactions match these filters." : "No transactions yet. Add your first transaction."}</div></td></tr>}
        </tbody></table></div>
        <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{transactions.length}</strong> transactions</span><span>All amounts in Indian Rupees (₹)</span></div>
      </motion.section>
    </div>
  );
}
