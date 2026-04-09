"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNavigation } from "@/lib/docs-navigation";

export default function DocsSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState({});

  const toggleSection = (title) => {
    setCollapsed((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <nav className="docs-sidebar" aria-label="Documentación">
      <div className="docs-sidebar__content">
        {docsNavigation.map((section) => {
          const isCollapsed = collapsed[section.title];
          const hasActive = section.items.some((item) => pathname === item.href);

          return (
            <div key={section.title} className="docs-sidebar__section">
              <button
                className={`docs-sidebar__section-title ${hasActive ? "docs-sidebar__section-title--active" : ""}`}
                onClick={() => toggleSection(section.title)}
                aria-expanded={!isCollapsed}
              >
                <span>{section.title}</span>
                <svg
                  className={`docs-sidebar__chevron ${isCollapsed ? "" : "docs-sidebar__chevron--open"}`}
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {!isCollapsed && (
                <ul className="docs-sidebar__items">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`docs-sidebar__link ${isActive ? "docs-sidebar__link--active" : ""}`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
