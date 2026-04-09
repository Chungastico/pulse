"use client";

import { useState, useCallback } from "react";
import DocsHeader from "@/components/docs/DocsHeader";
import DocsSidebar from "@/components/docs/DocsSidebar";
import DocsMobileDrawer from "@/components/docs/DocsMobileDrawer";

export default function DocsLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <div className="docs-layout">
      <DocsHeader onToggleSidebar={toggleSidebar} />
      <DocsMobileDrawer isOpen={sidebarOpen} onClose={closeSidebar} />
      <div className="docs-layout__body">
        <DocsSidebar />
        <div className="docs-layout__main">
          {children}
        </div>
      </div>
    </div>
  );
}
