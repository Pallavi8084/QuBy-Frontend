
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Menu, Search, Bell, Sparkles, ChevronDown,
  Command, CircleHelp, User, Settings, LogOut, X,
  LayoutDashboard, PanelsTopLeft, Rocket, BrainCircuit,
  Layers3, ChartNoAxesCombined, Megaphone, Target,
  Radar, ShieldCheck, Wallet, SearchX, Sun, Moon
} from "lucide-react";

const modules = [
  { title: "CEO Matrix", path: "/ceo-matrix", icon: LayoutDashboard },
  { title: "QuBy Studio", path: "/quby-studio", icon: PanelsTopLeft },
  { title: "Start My Business", path: "/start-business", icon: Rocket },
  { title: "QuBy Brain", path: "/quby-brain", icon: BrainCircuit },
  { title: "Sector Engine", path: "/sector-engine", icon: Layers3 },
  { title: "AI Media & Auto-Post", path: "/ai-media", icon: Sparkles },
  { title: "Analytics & Speed", path: "/analytics", icon: ChartNoAxesCombined },
  { title: "Paid Ads Lab", path: "/paid-ads", icon: Megaphone },
  { title: "Growth Missions", path: "/growth-missions", icon: Target },
  { title: "Competitor Radar", path: "/competitor-radar", icon: Radar },
  { title: "Site & Safe Auditor", path: "/site-auditor", icon: ShieldCheck },
  { title: "Business Settings", path: "/business-settings", icon: Settings },
  { title: "Credit Wallet", path: "/credit-wallet", icon: Wallet },
  { title: "Super-Admin Panel", path: "/super-admin", icon: ShieldCheck }
];

export default function Navbar({ onMenuClick, onAskQuBy }) {
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [theme, setTheme] = useState(
    () => localStorage.getItem("quby-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("quby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "light" ? "dark" : "light"
    );
  };

  const currentModule = modules.find(
    (item) => item.path === location.pathname
  );

  const pageTitle = currentModule?.title || "Overview";

  const filteredModules = modules.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        setShowSearch(true);
      }

      if (event.key === "Escape") {
        setShowSearch(false);
        setShowNotifications(false);
        setShowHelp(false);
        setShowProfile(false);
        setShowLogoutConfirm(false);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const openModule = (path) => {
    navigate(path);
    setSearch("");
    setShowSearch(false);
    setShowProfile(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("quby-demo-user");
    setShowLogoutConfirm(false);
    setShowProfile(false);
    navigate("/login", { replace: true });
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button menu-button" onClick={onMenuClick}>
          <Menu size={20} />
        </button>

        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-divider">/</span>
          <strong>{pageTitle}</strong>
        </div>
      </div>

      <div className="topbar-right">
        <div className="search-box" style={{ position: "relative" }}>
          <Search size={16} />

          <input
            ref={searchRef}
            value={search}
            onFocus={() => setShowSearch(true)}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSearch(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filteredModules.length > 0) {
                openModule(filteredModules[0].path);
              }
            }}
            placeholder="Search anything..."
          />

          {search ? (
            <button
              className="icon-button"
              onClick={() => {
                setSearch("");
                setShowSearch(false);
              }}
            >
              <X size={14} />
            </button>
          ) : (
            <span className="search-shortcut">
              <Command size={11} /> K
            </span>
          )}

          {showSearch && (
            <div
              className="notification-popover"
              style={{
                position: "absolute",
                top: "calc(100% + 12px)",
                left: 0,
                width: "280px",
                zIndex: 100
              }}
            >
              <strong>{search ? "Search results" : "Quick navigation"}</strong>

              {filteredModules.length > 0 ? (
                filteredModules.slice(0, 6).map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.path}
                      onClick={() => openModule(item.path)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        width: "100%",
                        padding: "10px 4px",
                        border: "none",
                        background: "transparent",
                        textAlign: "left",
                        color: "inherit"
                      }}
                    >
                      <Icon size={16} />
                      <span>{item.title}</span>
                    </button>
                  );
                })
              ) : (
                <p style={{ padding: "12px 0" }}>
                  <SearchX size={15} /> No matching modules found.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="credit-pill">
          <Sparkles size={14} />
          <span>250 Credits</span>
        </div>

        <div className="demo-label">DEMO</div>

        <button
          className="icon-button theme-toggle"
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          aria-label="Toggle color theme"
        >
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>

        <div className="notification-wrap">
          <button
            className="icon-button notification-button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowHelp(false);
              setShowProfile(false);
            }}
          >
            <Bell size={18} />
            <i />
          </button>

          {showNotifications && (
            <div className="notification-popover">
              <strong>Notifications</strong>
              <p>Your workspace is ready to explore.</p>
              <p>You have 250 demo credits available.</p>
            </div>
          )}
        </div>

        <div className="notification-wrap">
          <button
            className="help-button"
            onClick={() => {
              setShowHelp(!showHelp);
              setShowNotifications(false);
              setShowProfile(false);
            }}
          >
            <CircleHelp size={17} />
          </button>

          {showHelp && (
            <div className="notification-popover">
              <strong>Need Help?</strong>
              <p>Explore the workspace using the sidebar.</p>
              <p>Use search to quickly find any module.</p>
              <p>This is a frontend demo workspace.</p>
            </div>
          )}
        </div>

        <button className="ask-quby-button" onClick={onAskQuBy}>
          <Sparkles size={15} />
          Ask QuBy
        </button>

        <div className="notification-wrap">
          <button
            className="profile-button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
              setShowHelp(false);
            }}
          >
            <span className="profile-avatar">U</span>
            <ChevronDown size={14} />
          </button>

          {showProfile && (
            <div className="notification-popover">
              <strong>My Workspace</strong>

              <p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <User size={15} /> Demo User
              </p>

              <button
                onClick={() => openModule("/business-settings")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "10px 0",
                  border: "none",
                  background: "transparent",
                  color: "inherit",
                  cursor: "pointer"
                }}
              >
                <Settings size={15} /> Business Settings
              </button>

              <button
                onClick={() => {
                  setShowProfile(false);
                  setShowLogoutConfirm(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "10px 0",
                  border: "none",
                  borderTop: "1px solid var(--border)",
                  background: "transparent",
                  color: "#c45b52",
                  cursor: "pointer"
                }}
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {showLogoutConfirm && (
        <div
          className="demo-modal-overlay"
          style={{ zIndex: 9999 }}
          onClick={() => setShowLogoutConfirm(false)}
        >
          <div
            className="demo-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="demo-modal-close"
              onClick={() => setShowLogoutConfirm(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div style={{ marginBottom: 16, color: "#c45b52" }}>
              <LogOut size={28} />
            </div>

            <h2>Log out of QuBy?</h2>
            <p>Are you sure you want to leave your workspace?</p>

            <div className="demo-modal-actions">
              <button
                className="demo-cancel"
                onClick={() => setShowLogoutConfirm(false)}
              >
                Cancel
              </button>

              <button
                className="demo-submit"
                onClick={handleLogout}
                style={{ background: "#b94c43" }}
              >
                Yes, Logout
              </button>
            </div>

            <p style={{ fontSize: 11, marginTop: 14, opacity: 0.65 }}>
              Frontend demo logout · No backend authentication
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
