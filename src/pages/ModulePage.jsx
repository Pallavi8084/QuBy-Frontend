
import CEOMatrix from "./CEOMatrix";

import {
  QuByStudio,
  StartBusiness,
  QuByBrain,
  SectorEngine,
  AIMedia,
  AnalyticsSpeed,
  PaidAds,
  GrowthMissions,
  CompetitorRadar,
  SiteAuditor,
  BusinessSettings,
  CreditWallet,
  SuperAdmin
} from "./OtherModules";

export default function ModulePage({ module }) {
  const modulePages = {
    "CEO Matrix": CEOMatrix,
    "QuBy Studio": QuByStudio,
    "Start My Business": StartBusiness,
    "QuBy Brain": QuByBrain,
    "Sector Engine": SectorEngine,
    "AI Media & Auto-Post": AIMedia,
    "Analytics & Speed": AnalyticsSpeed,
    "Paid Ads Lab": PaidAds,
    "Growth Missions": GrowthMissions,
    "Competitor Radar": CompetitorRadar,
    "Site & Safe Auditor": SiteAuditor,
    "Business Settings": BusinessSettings,
    "Credit Wallet": CreditWallet,
    "Super-Admin Panel": SuperAdmin
  };

  const SelectedPage = modulePages[module?.title];

  if (!SelectedPage) {
    return <div className="other-module">Module not found.</div>;
  }

  return <SelectedPage />;
}
