import {
  BarChart3,
  CircleDollarSign,
  LayoutDashboard,
  ShieldCheck,
  ReceiptText,
  Target,
  X,
} from "lucide-react";
import brandMark from "../assets/studentspend-mark.svg";
import PillNav from "./PillNav.jsx";

const navItems = [
  { href: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={19} strokeWidth={1.9} /> },
  { href: "transactions", label: "Transactions", icon: <ReceiptText size={19} strokeWidth={1.9} /> },
  { href: "budgets", label: "Budgets", icon: <CircleDollarSign size={19} strokeWidth={1.9} /> },
  { href: "analytics", label: "Analytics", icon: <BarChart3 size={19} strokeWidth={1.9} /> },
  { href: "goals", label: "Savings goals", icon: <Target size={19} strokeWidth={1.9} /> },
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
        <PillNav items={navItems} activeHref={activePage} onItemClick={(item) => onNavigate(item.href)} ariaLabel="Main navigation" />
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-icon"><ShieldCheck size={18} /></div>
            <strong>Private by default</strong>
            <p>Your transactions stay saved in this browser.</p>
            <div className="note-meta">STORED LOCALLY</div>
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
