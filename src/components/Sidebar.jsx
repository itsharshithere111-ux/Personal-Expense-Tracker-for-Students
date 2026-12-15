import {
  BarChart3,
  CircleDollarSign,
  LayoutDashboard,
  PiggyBank,
  ReceiptText,
  Target,
  X,
} from "lucide-react";
import brandMark from "../assets/studentspend-mark.svg";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ReceiptText },
  { id: "budgets", label: "Budgets", icon: CircleDollarSign },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "goals", label: "Savings goals", icon: Target },
];

export default function Sidebar({ activePage, onNavigate, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand-row">
          <img className="brand-mark" src={brandMark} alt="" />
          <div className="brand-name">student<span>spend</span><small>PERSONAL FINANCE</small></div>
          <button className="icon-button mobile-close" onClick={onClose} aria-label="Close navigation"><X size={19} /></button>
        </div>
        <div className="nav-caption">MENU</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${activePage === id ? "active" : ""}`} onClick={() => onNavigate(id)}>
              <Icon size={19} strokeWidth={1.9} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-icon"><PiggyBank size={19} /></div>
            <strong>Small steps add up.</strong>
            <p>Every rupee you track is a step towards your goals.</p>
            <div className="note-spark">✦ &nbsp; Keep it up!</div>
          </div>
          <div className="profile-row">
            <div className="avatar">S</div>
            <div><strong>Student</strong><span>My personal account</span></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>
    </>
  );
}
