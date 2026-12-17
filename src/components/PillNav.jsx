import { useId, useState } from "react";
import { motion } from "framer-motion";
import "./PillNav.css";

export default function PillNav({
  items,
  activeHref,
  defaultActiveIndex = 0,
  onItemClick,
  ariaLabel = "Main",
  className = "",
}) {
  const navId = useId();
  const [selectedIndex, setSelectedIndex] = useState(defaultActiveIndex);
  const controlled = activeHref !== undefined;
  const activeIndex = controlled ? items.findIndex((item) => item.href === activeHref) : selectedIndex;

  return (
    <nav className={`pill-nav ${className}`.trim()} aria-label={ariaLabel}>
      {items.map((item, index) => {
        const active = index === activeIndex;
        return (
          <motion.button
            key={item.href ?? item.label}
            className="pill-nav__item"
            type="button"
            aria-label={item.ariaLabel}
            aria-current={active ? "page" : undefined}
            onClick={(event) => {
              if (!controlled) setSelectedIndex(index);
              onItemClick?.(item, index, event);
            }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {active && (
              <motion.span
                className="pill-nav__active"
                layoutId={`pill-nav-active-${navId}`}
                transition={{ type: "spring", stiffness: 440, damping: 36 }}
                aria-hidden="true"
              />
            )}
            <span className="pill-nav__icon" aria-hidden="true">{item.icon}</span>
            <span className="pill-nav__label">{item.label}</span>
            {active && <motion.span className="pill-nav__dot" layoutId={`pill-nav-dot-${navId}`} aria-hidden="true" />}
          </motion.button>
        );
      })}
    </nav>
  );
}
