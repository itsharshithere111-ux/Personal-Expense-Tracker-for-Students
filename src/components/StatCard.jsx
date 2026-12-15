import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

export default function StatCard({ title, amount, icon, tone, helper, progress }) {
  const Icon = icon === "income" ? ArrowDownLeft : icon === "expense" ? ArrowUpRight : Wallet;
  return (
    <article className={`stat-card stat-${tone}`}>
      <div className="stat-top">
        <span className="stat-label">{title}</span>
        <span className="stat-icon"><Icon size={19} /></span>
      </div>
      <div className="stat-value">{amount}</div>
      {typeof progress === "number" ? (
        <div className="stat-progress-wrap"><div className="mini-track"><span style={{ width: `${Math.min(progress, 100)}%` }} /></div><span className="stat-helper">{helper}</span></div>
      ) : <div className="stat-helper">{helper}</div>}
    </article>
  );
}
