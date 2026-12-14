
import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";

const modules = [
  { path: "ceo-matrix", title: "CEO Matrix", subtitle: "Your business command centre.", icon: "LayoutDashboard" },
  { path: "quby-studio", title: "QuBy Studio", subtitle: "Create and manage your digital presence.", icon: "PanelsTopLeft" },
  { path: "start-business", title: "Start My Business", subtitle: "Turn your business idea into a clear action plan.", icon: "Rocket" },
  { path: "quby-brain", title: "QuBy Brain", subtitle: "Your intelligent business knowledge hub.", icon: "Brain" },
  { path: "sector-engine", title: "Sector Engine", subtitle: "Explore insights for your business sector.", icon: "Layers3" },
  { path: "ai-media", title: "AI Media & Auto-Post", subtitle: "Plan, create and organise your content.", icon: "Instagram" },
  { path: "analytics", title: "Analytics & Speed", subtitle: "Understand your performance at a glance.", icon: "ChartNoAxesCombined" },
  { path: "paid-ads", title: "Paid Ads Lab", subtitle: "Plan and monitor your advertising campaigns.", icon: "Megaphone" },
  { path: "growth-missions", title: "Growth Missions", subtitle: "Build momentum with focused growth sprints.", icon: "Target" },
  { path: "competitor-radar", title: "Competitor Radar", subtitle: "Keep an eye on your competitive landscape.", icon: "Radar" },
  { path: "site-auditor", title: "Site & Safe Auditor", subtitle: "Review your website health and safety.", icon: "ShieldCheck" },
  { path: "business-settings", title: "Business Settings", subtitle: "Manage your workspace preferences.", icon: "Settings" },
  { path: "credit-wallet", title: "Credit Wallet", subtitle: "Track your available AI credits.", icon: "Wallet" },
  { path: "super-admin", title: "Super-Admin Panel", subtitle: "Manage platform operations and access.", icon: "Shield" },
];

export default function App() {
  return (
    <Routes>
      {/* Public authentication page */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />


      {/* Dashboard and application modules */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        {modules.map((module) => (
          <Route
            key={module.path}
            path={module.path}
            element={<ModulePage module={module} />}
          />
        ))}
      </Route>

      {/* Default page */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
