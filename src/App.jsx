import { useEffect, useMemo, useState } from "react";
import { Menu, Moon, Plus, Sun } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Sidebar from "./components/Sidebar.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import Analytics from "./pages/Analytics.jsx";
import Budgets from "./pages/Budgets.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Goals from "./pages/Goals.jsx";
import Transactions from "./pages/Transactions.jsx";
import { loadAppData, loadTheme, saveAppData, saveTheme } from "./utils/storage.js";
import { monthKey } from "./utils/finance.js";

const pageTitles = {
  dashboard: ["Dashboard", "Your financial home"],
  transactions: ["Transactions", "Keep track of every rupee"],
  budgets: ["Budgets", "Plan your spending"],
  analytics: ["Analytics", "Understand your money"],
  goals: ["Savings goals", "Save for what matters"],
};

export default function App() {
  const [data, setData] = useState(loadAppData);
  const [theme, setTheme] = useState(loadTheme);
  const [activePage, setActivePage] = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState("");
  const budgets = useMemo(() => data.budgets.month === monthKey() ? data.budgets : { ...data.budgets, month: monthKey() }, [data.budgets]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);
  useEffect(() => saveAppData(data), [data]);
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const navigate = (page) => { setActivePage(page); setMobileNavOpen(false); };
  const addTransaction = (form) => {
    const transaction = { ...form, id: crypto.randomUUID() };
    setData((current) => ({ ...current, transactions: [transaction, ...current.transactions] }));
    setShowForm(false); setToast("Transaction added successfully");
  };
  const updateTransaction = (form) => {
    setData((current) => ({ ...current, transactions: current.transactions.map((item) => item.id === editing.id ? { ...form, id: editing.id } : item) }));
    setEditing(null); setShowForm(false); setToast("Transaction updated");
  };
  const deleteTransaction = (item) => {
    if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    setData((current) => ({ ...current, transactions: current.transactions.filter((transaction) => transaction.id !== item.id) }));
    setToast("Transaction deleted");
  };
  const exportCSV = () => {
    const header = ["Title", "Type", "Category", "Amount (INR)", "Date", "Description"];
    const rows = data.transactions.map((item) => [item.title, item.type, item.category, item.amount, item.date, item.description || ""]);
    const csv = [header, ...rows].map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url; link.download = `studentspend-transactions-${monthKey()}.csv`; link.click();
    URL.revokeObjectURL(url);
    setToast("Transactions exported as CSV");
  };
  const openNewTransaction = () => { setEditing(null); setShowForm(true); };
  const openEditTransaction = (item) => { setEditing(item); setShowForm(true); };
  const title = pageTitles[activePage];

  return (
    <MotionConfig reducedMotion="user">
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={navigate} open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="icon-button menu-button" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Menu size={21} /></button><span className="breadcrumb-muted">Workspace</span><span className="breadcrumb-separator">/</span><strong>{title[0]}</strong></div><div className="topbar-right"><span className="today-date">{new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</span><button className="theme-toggle" onClick={() => setTheme((current) => current === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button><button className="button button-primary topbar-add" onClick={openNewTransaction}><Plus size={17} /><span>Add new</span></button></div></header>
        <div className="main-scroll">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activePage}
              className="page-transition"
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {activePage === "dashboard" && <Dashboard transactions={data.transactions} budgets={budgets} onAdd={openNewTransaction} onNavigate={navigate} />}
              {activePage === "transactions" && <Transactions transactions={data.transactions} onAdd={openNewTransaction} onEdit={openEditTransaction} onDelete={deleteTransaction} onExport={exportCSV} />}
              {activePage === "budgets" && <Budgets transactions={data.transactions} budgets={budgets} onSave={(next) => { setData((current) => ({ ...current, budgets: next })); setToast("Budget settings saved"); }} />}
              {activePage === "analytics" && <Analytics transactions={data.transactions} budgets={budgets} />}
              {activePage === "goals" && <Goals goals={data.goals} onAdd={(goal) => { setData((current) => ({ ...current, goals: [...current.goals, goal] })); setToast("Savings goal created"); }} onContribute={(id, amount) => { setData((current) => ({ ...current, goals: current.goals.map((goal) => goal.id === id ? { ...goal, saved: goal.saved + amount } : goal) })); setToast("Savings contribution added"); }} onDelete={(goal) => { if (window.confirm(`Delete the “${goal.name}” savings goal?`)) { setData((current) => ({ ...current, goals: current.goals.filter((item) => item.id !== goal.id) })); setToast("Savings goal deleted"); } }} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <AnimatePresence>
        {showForm && <TransactionForm initialValue={editing} onSave={editing ? updateTransaction : addTransaction} onClose={() => { setShowForm(false); setEditing(null); }} />}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div className="toast-message" role="status" initial={{ opacity: 0, y: 12, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 8, x: "-50%" }} transition={{ duration: 0.18 }}>{toast}</motion.div>}</AnimatePresence>
    </div>
    </MotionConfig>
  );
}
