import { useMemo } from "react";
import { ArrowRight, ArrowUpRight, Lightbulb, Plus, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Doughnut } from "react-chartjs-2";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import StatCard from "../components/StatCard.jsx";
import { CATEGORY_COLORS, formatDate, formatMoney, getMonthSummary, monthKey } from "../utils/finance.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const tips = [
  "Try the 24-hour rule: wait a day before buying something that's not on your list.",
  "Small daily savings can add up. Pack a snack from home a couple of days this week.",
  "Set aside a little from every income entry before planning the rest of your spending.",
  "Review subscriptions and recharge plans once a month to spot easy savings.",
];

export default function Dashboard({ transactions, budgets, onAdd, onNavigate }) {
  const summary = getMonthSummary(transactions);
  const spentByCategory = useMemo(() => {
    const map = {};
    transactions.filter((item) => item.type === "expense" && monthKey(item.date) === monthKey()).forEach((item) => {
      map[item.category] = (map[item.category] || 0) + item.amount;
    });
    return map;
  }, [transactions]);
  const entries = Object.entries(spentByCategory).sort((a, b) => b[1] - a[1]);
  const topCategory = entries[0];
  const now = new Date();
  const remainingDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate() + 1;
  const dailyLimit = Math.max(0, (budgets.monthly - summary.expenses) / remainingDays);
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const chartData = {
    labels: entries.map(([name]) => name),
    datasets: [{ data: entries.map(([, value]) => value), backgroundColor: entries.map(([name]) => CATEGORY_COLORS[name] || CATEGORY_COLORS.Other), borderWidth: 0, hoverOffset: 5 }],
  };
  const doughnutOptions = {
    cutout: "74%",
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${formatMoney(context.raw)}`,
        },
      },
    },
  };

  return (
    <div className="page-content">
      <section className="welcome-row">
        <div><div className="eyebrow">MONTHLY OVERVIEW</div><h1>Good to see you, Student</h1><p>Here’s your financial snapshot for this month.</p></div>
        <button className="button button-primary" onClick={onAdd}><Plus size={18} /> Add transaction</button>
      </section>
      <section className="stats-grid">
        <StatCard title="Total balance" amount={formatMoney(summary.balance)} icon="balance" tone="purple" helper="Income minus expenses this month" index={0} />
        <StatCard title="Total income" amount={formatMoney(summary.income)} icon="income" tone="green" helper="Money received this month" index={1} />
        <StatCard title="Total expenses" amount={formatMoney(summary.expenses)} icon="expense" tone="orange" helper="Money spent this month" index={2} />
        <StatCard title="Monthly budget left" amount={formatMoney(Math.max(0, budgets.monthly - summary.expenses))} tone="blue" progress={budgets.monthly ? (summary.expenses / budgets.monthly) * 100 : 0} helper={`${Math.round(budgets.monthly ? (summary.expenses / budgets.monthly) * 100 : 0)}% of ${formatMoney(budgets.monthly)} used`} index={3} />
      </section>
      <section className="dashboard-grid">
        <motion.article className="panel spending-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.34, delay: 0.12 }}>
          <div className="panel-heading"><div><h2>Spending overview</h2><p>Your category breakdown this month</p></div><button className="text-button" onClick={() => onNavigate("analytics")}>See analytics <ArrowRight size={15} /></button></div>
          {entries.length ? <div className="spending-content"><div className="donut-wrap"><Doughnut data={chartData} options={doughnutOptions} /><div className="donut-center"><span>SPENT</span><strong>{formatMoney(summary.expenses)}</strong></div></div><div className="category-legend">{entries.slice(0, 5).map(([name, value]) => <div className="legend-row" key={name}><span className="legend-label"><i style={{ backgroundColor: CATEGORY_COLORS[name] }} />{name}</span><strong>{formatMoney(value)}</strong></div>)}</div></div> : <div className="empty-chart">Add expenses to see your spending breakdown.</div>}
        </motion.article>
        <motion.article className="panel budget-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.34, delay: 0.17 }}>
          <div className="panel-heading"><div><h2>Budget check-in</h2><p>Monthly spending limit</p></div><span className="budget-badge">THIS MONTH</span></div>
          <div className="budget-total"><strong>{formatMoney(summary.expenses)}</strong><span>of {formatMoney(budgets.monthly)}</span></div>
          <div className="budget-track"><span className={summary.expenses > budgets.monthly ? "over-budget" : ""} style={{ width: `${budgets.monthly ? Math.min((summary.expenses / budgets.monthly) * 100, 100) : 0}%` }} /></div>
          <div className="budget-foot"><span>{summary.expenses > budgets.monthly ? "You’re over your limit" : `${formatMoney(Math.max(0, budgets.monthly - summary.expenses))} left to spend`}</span><strong>{Math.round(budgets.monthly ? summary.expenses / budgets.monthly * 100 : 0)}%</strong></div>
          <div className={`daily-limit ${summary.expenses > budgets.monthly ? "warning" : ""}`}><div className="daily-icon"><TrendingUp size={18} /></div><div><span>Suggested daily spend</span><strong>{formatMoney(dailyLimit)} <small>/ day</small></strong></div><span className="daily-hint">over {remainingDays} days</span></div>
          {summary.expenses > budgets.monthly && <p className="budget-warning" role="status">Monthly budget exceeded by {formatMoney(summary.expenses - budgets.monthly)}. Consider reviewing your spending.</p>}
        </motion.article>
      </section>
      <section className="bottom-grid">
        <motion.article className="panel recent-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.34, delay: 0.22 }}>
          <div className="panel-heading"><div><h2>Recent transactions</h2><p>Your latest money moves</p></div><button className="text-button" onClick={() => onNavigate("transactions")}>View all <ArrowRight size={15} /></button></div>
          {recent.length ? <div className="recent-list">{recent.map((item, index) => <motion.div className="recent-row" key={item.id} initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2, delay: 0.24 + index * 0.035 }}><span className={`transaction-avatar ${item.type}`}>{item.type === "income" ? <ArrowUpRight size={17} /> : item.title.slice(0, 1).toUpperCase()}</span><div className="recent-info"><strong>{item.title}</strong><span>{item.category} · {formatDate(item.date)}</span></div><strong className={`recent-amount ${item.type}`}>{item.type === "income" ? "+" : "−"}{formatMoney(item.amount)}</strong></motion.div>)}</div> : <p className="empty-state">No transactions yet. Add your first one to get started.</p>}
        </motion.article>
        <motion.article className="tip-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.34, delay: 0.27 }}><div className="tip-top"><span className="tip-icon"><Lightbulb size={18} /></span><span className="eyebrow">A PRACTICAL TIP</span></div><h2>A tip for your wallet</h2><p>{tips[new Date().getDate() % tips.length]}</p><button className="tip-link" onClick={() => onNavigate("budgets")}>Explore your budgets <ArrowRight size={15} /></button></motion.article>
      </section>
    </div>
  );
}
