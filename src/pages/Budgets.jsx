import { useEffect, useState } from "react";
import { AlertTriangle, Check, Save } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES, CATEGORY_COLORS, formatMoney, monthKey } from "../utils/finance.js";

export default function Budgets({ transactions, budgets, onSave }) {
  const [monthly, setMonthly] = useState(budgets.monthly);
  const [categoryBudgets, setCategoryBudgets] = useState(budgets.categories);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setMonthly(budgets.monthly); setCategoryBudgets(budgets.categories); }, [budgets]);
  const spent = (category) => transactions.filter((item) => item.type === "expense" && item.category === category && monthKey(item.date) === monthKey()).reduce((sum, item) => sum + item.amount, 0);
  const totalSpent = transactions.filter((item) => item.type === "expense" && monthKey(item.date) === monthKey()).reduce((sum, item) => sum + item.amount, 0);
  const save = (event) => {
    event.preventDefault();
    if (!Number.isFinite(Number(monthly)) || Number(monthly) <= 0 || CATEGORIES.some((name) => !Number.isFinite(Number(categoryBudgets[name])) || Number(categoryBudgets[name]) < 0)) return;
    onSave({ month: monthKey(), monthly: Number(monthly), categories: Object.fromEntries(CATEGORIES.map((name) => [name, Number(categoryBudgets[name])])) });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };
  return (
    <div className="page-content">
      <section className="page-title-row"><div><div className="eyebrow">PLAN WITH CONFIDENCE</div><h1>Budget management</h1><p>Set realistic limits and keep your spending on track.</p></div></section>
      <motion.form onSubmit={save} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.08 }}>
        <section className="budget-overview panel"><div><div className="eyebrow">MONTHLY SPENDING LIMIT</div><h2>Give every rupee a purpose.</h2><p>Your overall spending allowance for {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.</p></div><label className="monthly-budget-input"><span>Monthly budget</span><div><span>₹</span><input type="number" min="1" step="1" value={monthly} onChange={(event) => setMonthly(event.target.value)} required /></div></label><div className="overview-progress"><div className="budget-total"><strong>{formatMoney(totalSpent)}</strong><span>spent of {formatMoney(monthly)}</span></div><div className="budget-track"><span className={totalSpent > monthly ? "over-budget" : ""} style={{ width: `${monthly ? Math.min(totalSpent / monthly * 100, 100) : 0}%` }} /></div><div className={`budget-foot ${totalSpent > monthly ? "warning-text" : ""}`}><span>{totalSpent > monthly ? <><AlertTriangle size={14} /> Over budget by {formatMoney(totalSpent - monthly)}</> : `${formatMoney(Math.max(0, monthly - totalSpent))} remaining`}</span><strong>{Math.round(monthly ? totalSpent / monthly * 100 : 0)}%</strong></div></div></section>
        <section className="panel category-budget-panel"><div className="panel-heading"><div><h2>Category budgets</h2><p>Choose a monthly limit for each spending category.</p></div><span className="budget-badge">9 CATEGORIES</span></div><div className="category-budget-list">{CATEGORIES.map((category) => { const amount = spent(category); const limit = Number(categoryBudgets[category]) || 0; const percent = limit ? amount / limit * 100 : 0; return <div className="category-budget-row" key={category}><span className="category-dot" style={{ background: CATEGORY_COLORS[category] }} /><div className="category-budget-name"><strong>{category}</strong><span>{formatMoney(amount)} spent</span></div><div className="category-budget-progress"><div className="budget-track"><span className={percent > 100 ? "over-budget" : ""} style={{ width: `${Math.min(percent, 100)}%`, background: percent > 100 ? undefined : CATEGORY_COLORS[category] }} /></div><span className={percent > 100 ? "warning-text" : ""}>{limit ? `${Math.round(percent)}% used` : "No limit set"}</span></div><label className="category-limit"><span className="sr-only">{category} monthly budget</span><span>₹</span><input type="number" min="0" step="1" value={categoryBudgets[category] ?? 0} onChange={(event) => setCategoryBudgets((current) => ({ ...current, [category]: event.target.value }))} /></label>{percent > 100 && <div className="category-alert"><AlertTriangle size={14} /> Over limit</div>}</div>; })}</div><div className="budget-save-row"><span>{saved && <span className="saved-message"><Check size={15} /> Budget saved</span>}</span><button className="button button-primary" type="submit"><Save size={17} /> Save budget</button></div></section>
      </motion.form>
    </div>
  );
}
