
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, PanelsTopLeft, Rocket, BrainCircuit, Layers3,
  Sparkles, ChartNoAxesCombined, Megaphone, Target, Radar,
  ShieldCheck, Settings2, Wallet, Shield, Leaf, ChevronLeft
} from "lucide-react";

const groups = [
  {
    label: "CORE",
    links: [
      { name: "CEO Matrix", path: "/ceo-matrix", icon: LayoutDashboard },
      { name: "QuBy Studio", path: "/quby-studio", icon: PanelsTopLeft },
      { name: "Start My Business", path: "/start-business", icon: Rocket },
      { name: "QuBy Brain", path: "/quby-brain", icon: BrainCircuit }
    ]
  },
  {
    label: "GROWTH",
    links: [
      { name: "Sector Engine", path: "/sector-engine", icon: Layers3 },
      { name: "AI Media & Auto-Post", path: "/ai-media", icon: Sparkles },
      { name: "Analytics & Speed", path: "/analytics", icon: ChartNoAxesCombined },
      { name: "Paid Ads Lab", path: "/paid-ads", icon: Megaphone },
      { name: "Growth Missions", path: "/growth-missions", icon: Target },
      { name: "Competitor Radar", path: "/competitor-radar", icon: Radar }
    ]
  },
  {
    label: "SYSTEM",
    links: [
      { name: "Site & Safe Auditor", path: "/site-auditor", icon: ShieldCheck },
      { name: "Business Settings", path: "/business-settings", icon: Settings2 },
      { name: "Credit Wallet", path: "/credit-wallet", icon: Wallet },
      { name: "Super-Admin Panel", path: "/super-admin", icon: Shield }
    ]
  }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Leaf size={21} /></div>
          <div>
            <div className="brand-name">QuBy<span>OS</span></div>
            <div className="brand-caption">BUSINESS INTELLIGENCE</div>
          </div>
          <button className="sidebar-close" onClick={onClose}>
            <ChevronLeft size={18} />
          </button>
        </div>

        <div className="workspace-switch">
          <div className="workspace-avatar">W</div>
          <div className="workspace-info">
            <strong>My Workspace</strong>
            <span>Free plan · Demo</span>
          </div>
          <span className="workspace-dot" />
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className="nav-link" onClick={onClose}>
            <LayoutDashboard size={17} />
            <span>Overview</span>
          </NavLink>

          {groups.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-group-label">{group.label}</div>
              {group.links.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">✦</div>
          <div>
            <strong>Need a little help?</strong>
            <span>Explore your QuBy workspace</span>
          </div>
        </div>
      </aside>
    </>
  );
}
