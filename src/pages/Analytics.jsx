import { useMemo } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import { motion } from "framer-motion";
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Filler, Legend, LinearScale, Tooltip } from "chart.js";
import { CATEGORY_COLORS, formatMoney, monthKey } from "../utils/finance.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend, Filler);

export default function Analytics({ transactions, budgets }) {
  const analytics = useMemo(() => {
    const expenses = transactions.filter((item) => item.type === "expense");
    const incomes = transactions.filter((item) => item.type === "income");
    const categories = {};
    expenses.filter((item) => monthKey(item.date) === monthKey()).forEach((item) => { categories[item.category] = (categories[item.category] || 0) + item.amount; });
    const monthly = Array.from({ length: 6 }, (_, index) => {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - (5 - index));
      const key = monthKey(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-01`);
      return {
        label: date.toLocaleDateString("en-IN", { month: "short" }),
        expense: expenses.filter((item) => monthKey(item.date) === key).reduce((sum, item) => sum + item.amount, 0),
        income: incomes.filter((item) => monthKey(item.date) === key).reduce((sum, item) => sum + item.amount, 0),
      };
    });
    return { categories, monthly, expenseTotal: expenses.filter((item) => monthKey(item.date) === monthKey()).reduce((sum, item) => sum + item.amount, 0), incomeTotal: incomes.filter((item) => monthKey(item.date) === monthKey()).reduce((sum, item) => sum + item.amount, 0) };
  }, [transactions]);
  const categoryEntries = Object.entries(analytics.categories).sort((a, b) => b[1] - a[1]);
  const barData = { labels: analytics.monthly.map((item) => item.label), datasets: [{ label: "Income", data: analytics.monthly.map((item) => item.income), backgroundColor: "#5f8c72", borderRadius: 5, barPercentage: 0.62 }, { label: "Expenses", data: analytics.monthly.map((item) => item.expense), backgroundColor: "#87918b", borderRadius: 5, barPercentage: 0.62 }] };
  const doughnutData = { labels: categoryEntries.map(([name]) => name), datasets: [{ data: categoryEntries.map(([, amount]) => amount), backgroundColor: categoryEntries.map(([name]) => CATEGORY_COLORS[name] || CATEGORY_COLORS.Other), borderWidth: 0, hoverOffset: 5 }] };
  const doughnutOptions = {
    cutout: "70%",
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${formatMoney(context.raw)}`,
        },
      },
    },
  };
  const barOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 7, padding: 18 } }, tooltip: { callbacks: { label: (context) => ` ${context.dataset.label}: ${formatMoney(context.raw)}` } } }, scales: { x: { grid: { display: false }, border: { display: false } }, y: { beginAtZero: true, grid: { color: "rgba(140, 150, 170, .13)" }, border: { display: false }, ticks: { callback: (value) => `₹${Number(value) >= 1000 ? `${Number(value) / 1000}k` : value}` } } } };
  return (
    <div className="page-content">
      <section className="page-title-row"><div><div className="eyebrow">YOUR HABITS, AT A GLANCE</div><h1>Financial analytics</h1><p>Make better money decisions with a clearer picture.</p></div></section>
      <section className="analytics-summary">{[[ "Income this month", formatMoney(analytics.incomeTotal), "Across all income sources", "positive-text" ], [ "Expenses this month", formatMoney(analytics.expenseTotal), budgets.monthly ? `${Math.round(analytics.expenseTotal / budgets.monthly * 100)}% of your monthly budget` : "Set a budget to track usage", "" ], [ "Highest spending category", categoryEntries[0]?.[0] || "—", categoryEntries[0] ? `${formatMoney(categoryEntries[0][1])} spent this month` : "Add expenses to see insights", "top-category" ]].map(([label, amount, description, tone], index) => <motion.article key={label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.055 }}><span>{label}</span><strong className={tone}>{amount}</strong><small>{description}</small></motion.article>)}</section>
      <section className="analytics-grid"><motion.article className="panel analytics-chart-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.13 }}><div className="panel-heading"><div><h2>Income vs expenses</h2><p>Monthly comparison for the last six months</p></div><span className="budget-badge">6 MONTHS</span></div><div className="bar-chart-wrap"><Bar data={barData} options={barOptions} /></div></motion.article><motion.article className="panel analytics-chart-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.18 }}><div className="panel-heading"><div><h2>Spending by category</h2><p>Where your money went this month</p></div></div>{categoryEntries.length ? <div className="analytics-donut-wrap"><div className="analytics-donut"><Doughnut data={doughnutData} options={doughnutOptions} /></div><div className="analytics-legend">{categoryEntries.map(([name, amount]) => <div key={name}><span><i style={{ background: CATEGORY_COLORS[name] }} />{name}</span><strong>{formatMoney(amount)}</strong></div>)}</div></div> : <div className="empty-chart">Add expenses to see your category analytics.</div>}</motion.article></section>
      <motion.section className="panel report-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.23 }}><div><span className="eyebrow">MONTHLY REPORT</span><h2>{new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })} at a glance</h2><p>You received <strong>{formatMoney(analytics.incomeTotal)}</strong> and spent <strong>{formatMoney(analytics.expenseTotal)}</strong>. {analytics.incomeTotal >= analytics.expenseTotal ? `You have ${formatMoney(analytics.incomeTotal - analytics.expenseTotal)} left over this month.` : `You spent ${formatMoney(analytics.expenseTotal - analytics.incomeTotal)} more than your recorded income.`}</p></div><div className="report-stamp">MONTHLY<br />SUMMARY</div></motion.section>
    </div>
  );
}
