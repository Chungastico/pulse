"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { flattenNavigation } from "@/lib/docs-navigation";

export default function DocsSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const router = useRouter();

  const allPages = flattenNavigation();

  const results = query.trim()
    ? allPages.filter(
        (page) =>
          page.title.toLowerCase().includes(query.toLowerCase()) ||
          page.section.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  // Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside
  useEffect(() => {
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setQuery("");
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  const handleSelect = useCallback(
    (href) => {
      setIsOpen(false);
      setQuery("");
      router.push(href);
    },
    [router]
  );

  const highlightMatch = (text) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="docs-search__highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="docs-search" ref={containerRef}>
      <button
        className="docs-search__trigger"
        onClick={() => {
          setIsOpen(true);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span className="docs-search__placeholder">Buscar documentación...</span>
        <kbd className="docs-search__kbd">Ctrl K</kbd>
      </button>

      {isOpen && (
        <div className="docs-search__dropdown">
          <div className="docs-search__input-wrapper">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar en la documentación..."
              className="docs-search__input"
            />
            <kbd className="docs-search__kbd docs-search__kbd--small">Esc</kbd>
          </div>

          {query.trim() && (
            <div className="docs-search__results">
              {results.length > 0 ? (
                results.map((result) => (
                  <button
                    key={result.href}
                    className="docs-search__result"
                    onClick={() => handleSelect(result.href)}
                  >
                    <span className="docs-search__result-section">
                      {result.section}
                    </span>
                    <span className="docs-search__result-title">
                      {highlightMatch(result.title)}
                    </span>
                  </button>
                ))
              ) : (
                <div className="docs-search__empty">
                  No se encontraron resultados para &ldquo;{query}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
