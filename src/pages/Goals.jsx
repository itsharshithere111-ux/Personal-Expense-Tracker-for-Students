import { useState } from "react";
import { ArrowUpRight, Plus, Target, Trash2, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { formatMoney } from "../utils/finance.js";

export default function Goals({ goals, onAdd, onContribute, onDelete }) {
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    if (!name.trim()) return setError("Add a name for your savings goal.");
    if (!Number.isFinite(Number(target)) || Number(target) <= 0) return setError("Target amount must be greater than zero.");
    onAdd({ id: crypto.randomUUID(), name: name.trim(), target: Number(target), saved: 0, deadline });
    setName(""); setTarget(""); setDeadline(""); setError("");
  };
  const contribute = (goal) => {
    const raw = window.prompt(`How much would you like to add to “${goal.name}”?`);
    if (raw === null) return;
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount <= 0) return window.alert("Enter an amount greater than zero.");
    onContribute(goal.id, amount);
  };
  return (
    <div className="page-content">
      <section className="page-title-row"><div><div className="eyebrow">DREAM IT. SAVE FOR IT.</div><h1>Savings goals</h1><p>Turn the things you want into a plan you can follow.</p></div></section>
      <section className="goal-hero"><div className="goal-hero-icon"><Target size={25} /></div><div><span className="eyebrow">ONE STEP AT A TIME</span><h2>Make room for what matters.</h2><p>Track progress towards the things you’re saving for.</p></div><div className="goal-hero-decoration">✦</div></section>
      <section className="goal-grid">{goals.map((goal, index) => { const percent = Math.min(goal.target ? goal.saved / goal.target * 100 : 0, 100); const complete = goal.saved >= goal.target; return <motion.article className={`goal-card goal-tone-${index % 3}`} key={goal.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.24, delay: index * 0.06 }} whileHover={{ y: -2 }}><div className="goal-card-top"><span className="goal-icon"><Target size={20} /></span><button className="icon-button delete-button" onClick={() => onDelete(goal)} aria-label={`Delete ${goal.name}`}><Trash2 size={16} /></button></div><div className="goal-status">{complete ? <><Trophy size={13} /> Goal reached!</> : "SAVINGS GOAL"}</div><h3>{goal.name}</h3><div className="goal-amounts"><strong>{formatMoney(goal.saved)}</strong><span>of {formatMoney(goal.target)}</span></div><div className="goal-progress"><motion.span initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }} /></div><div className="goal-progress-foot"><span>{formatMoney(Math.max(0, goal.target - goal.saved))} to go</span><strong>{Math.round(percent)}%</strong></div>{goal.deadline && <p className="goal-deadline">Target date: {new Date(`${goal.deadline}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>}<button className="button button-outline goal-contribute" onClick={() => contribute(goal)} disabled={complete}><Plus size={16} /> {complete ? "Goal completed" : "Add savings"} <ArrowUpRight size={15} /></button></motion.article>; })}</section>
      <motion.section className="panel add-goal-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.13 }}><div className="panel-heading"><div><h2>Create a savings goal</h2><p>Start with a clear target. You can update your savings any time.</p></div></div><form className="goal-form" onSubmit={submit}><label className="field"><span>Goal name</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. New laptop" maxLength="50" required /></label><label className="field"><span>Target amount (₹)</span><input type="number" min="1" step="1" value={target} onChange={(event) => setTarget(event.target.value)} placeholder="25000" required /></label><label className="field"><span>Target date <em>Optional</em></span><input type="date" value={deadline} min={new Date().toISOString().slice(0, 10)} onChange={(event) => setDeadline(event.target.value)} /></label><div className="goal-form-submit"><span className="form-error">{error}</span><button className="button button-primary" type="submit"><Plus size={17} /> Create goal</button></div></form></motion.section>
    </div>
  );
}
