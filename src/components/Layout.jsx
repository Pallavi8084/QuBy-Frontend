
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Assistant from "./Assistant";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const toggleAssistant = () => {
    setAssistantOpen((prev) => !prev);
  };

  return (
    <div className="app-shell">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-area">
        <Navbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onAskQuBy={toggleAssistant}
        />

        <div className="page-content">
          <Outlet />
        </div>
      </main>

      <Assistant
        open={assistantOpen}
        onToggle={toggleAssistant}
      />
    </div>
  );
}
