import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import { motion } from "framer-motion";

export default function StatCard({ title, amount, icon, tone, helper, progress, index = 0 }) {
  const Icon = icon === "income" ? ArrowDownLeft : icon === "expense" ? ArrowUpRight : Wallet;
  return (
    <motion.article className={`stat-card stat-${tone}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -2, transition: { duration: 0.16 } }}>
      <div className="stat-top">
        <span className="stat-label">{title}</span>
        <span className="stat-icon"><Icon size={19} /></span>
      </div>
      <div className="stat-value">{amount}</div>
      {typeof progress === "number" ? (
        <div className="stat-progress-wrap"><div className="mini-track"><span style={{ width: `${Math.min(progress, 100)}%` }} /></div><span className="stat-helper">{helper}</span></div>
      ) : <div className="stat-helper">{helper}</div>}
    </motion.article>
  );
}
