"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getPrevNext } from "@/lib/docs-navigation";

export default function DocsNavigation() {
  const pathname = usePathname();
  const { prev, next } = getPrevNext(pathname);

  if (!prev && !next) return null;

  return (
    <nav className="docs-nav-footer" aria-label="Paginación de documentación">
      <div className="docs-nav-footer__inner">
        {prev ? (
          <Link href={prev.href} className="docs-nav-footer__link docs-nav-footer__link--prev">
            <span className="docs-nav-footer__direction">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Anterior
            </span>
            <span className="docs-nav-footer__title">{prev.title}</span>
            <span className="docs-nav-footer__section">{prev.section}</span>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link href={next.href} className="docs-nav-footer__link docs-nav-footer__link--next">
            <span className="docs-nav-footer__direction">
              Siguiente
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
            <span className="docs-nav-footer__title">{next.title}</span>
            <span className="docs-nav-footer__section">{next.section}</span>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
