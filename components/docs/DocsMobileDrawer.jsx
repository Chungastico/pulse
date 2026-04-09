"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNavigation } from "@/lib/docs-navigation";

export default function DocsMobileDrawer({ isOpen, onClose }) {
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`docs-drawer-overlay ${isOpen ? "docs-drawer-overlay--open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div className={`docs-drawer ${isOpen ? "docs-drawer--open" : ""}`}>
        <div className="docs-drawer__header">
          <span className="docs-drawer__title">Navegación</span>
          <button
            className="docs-drawer__close"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <nav className="docs-drawer__nav">
          {docsNavigation.map((section) => (
            <div key={section.title} className="docs-drawer__section">
              <span className="docs-drawer__section-title">
                {section.title}
              </span>
              <ul className="docs-drawer__items">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`docs-drawer__link ${isActive ? "docs-drawer__link--active" : ""}`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
