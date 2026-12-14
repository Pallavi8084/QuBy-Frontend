
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp, Users, Wallet, Activity, ArrowUpRight,
  ArrowRight, Plus, MoreHorizontal, Globe, Target, Sparkles
} from "lucide-react";
import StatCard from "../components/StatCard";

const activities = [
  { title: "Website performance reviewed", detail: "Site Auditor · 2 hours ago", status: "Completed", path: "/site-auditor" },
  { title: "New growth mission created", detail: "Growth Missions · 5 hours ago", status: "Active", path: "/growth-missions" },
  { title: "Social media plan generated", detail: "AI Media · Yesterday", status: "Completed", path: "/ai-media" },
  { title: "Business profile updated", detail: "QuBy Studio · Yesterday", status: "Completed", path: "/quby-studio" },
  { title: "Analytics report generated", detail: "Analytics & Speed · 2 days ago", status: "Completed", path: "/analytics" },
  { title: "Competitor analysis reviewed", detail: "Competitor Radar · 3 days ago", status: "Completed", path: "/competitor-radar" }
];

const performanceData = {
  "Last 7 days": {
    revenue: "₹28,500",
    growth: "+8.6%",
    values: [25, 35, 30, 55, 48, 75, 85],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  },
  "Last 30 days": {
    revenue: "₹1,24,500",
    growth: "+24.8%",
    values: [25, 35, 30, 55, 48, 75, 85],
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Nov", "Dec", "Jan"]
  },
  "Last 90 days": {
    revenue: "₹3,48,000",
    growth: "+18.2%",
    values: [35, 42, 38, 60, 55, 72, 90],
    labels: ["Oct", "Mid Oct", "Nov", "Mid Nov", "Dec", "Mid Dec", "Jan"]
  },
  "This year": {
    revenue: "₹12,45,000",
    growth: "+32.5%",
    values: [20, 30, 42, 38, 55, 72, 95],
    labels: ["Feb", "Apr", "Jun", "Aug", "Sep", "Nov", "Dec"]
  }
};

export default function Dashboard() {
  const navigate = useNavigate();

  const [period, setPeriod] = useState("Last 30 days");
  const [showAll, setShowAll] = useState(false);
  const [activePoint, setActivePoint] = useState(null);

  const chartData = performanceData[period];

  const chartPoints = chartData.values.map((value, index) => ({
    x: index * 100,
    y: 170 - value * 1.5,
    value,
    label: chartData.labels[index]
  }));

  const linePoints = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const areaPoints = `0,190 ${linePoints} 600,190`;

  const visibleActivities = showAll ? activities : activities.slice(0, 4);

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-content">
          <span className="welcome-tag">
            <Sparkles size={13} /> YOUR BUSINESS AT A GLANCE
          </span>

          <h1>Good evening, Explorer <span>✦</span></h1>

          <p>
            Your business journey starts here. Let's make something remarkable.
          </p>

          <button
            className="welcome-button"
            onClick={() => navigate("/quby-studio")}
          >
            Explore your workspace <ArrowRight size={15} />
          </button>
        </div>

        <div className="welcome-decoration">
          <div className="decoration-circle circle-one" />
          <div className="decoration-circle circle-two" />
          <div className="decoration-symbol">Q</div>
          <span>THINK · BUILD · GROW</span>
        </div>
      </div>

      <div className="dashboard-section-title">
        <div>
          <p className="eyebrow">YOUR OVERVIEW</p>
          <h2 className="section-main-title">Business snapshot</h2>
          <p className="page-subtitle">
            A little overview of your workspace today.
          </p>
        </div>

        <select
          className="btn-secondary period-select"
          value={period}
          onChange={(e) => {
            setPeriod(e.target.value);
            setActivePoint(null);
          }}
        >
          {Object.keys(performanceData).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Revenue"
          value={chartData.revenue}
          change={chartData.growth}
          note={`For ${period.toLowerCase()}`}
          icon={Wallet}
          tone="green"
        />

        <StatCard
          title="Active Customers"
          value="1,284"
          change="+8.4%"
          note="Growing steadily"
          icon={Users}
          tone="gold"
        />

        <StatCard
          title="Growth Score"
          value="78.6%"
          change="+5.2%"
          note="Your business momentum"
          icon={TrendingUp}
          tone="blue"
        />

        <StatCard
          title="Active Projects"
          value="12"
          change="+2 new"
          note="Across your workspace"
          icon={Activity}
          tone="purple"
        />
      </div>

      <div className="dashboard-grid">
        <section className="card performance-card">
          <div className="section-heading">
            <div>
              <h3 className="card-title">Growth performance</h3>
              <p className="card-description">
                Your business activity over the selected period
              </p>
            </div>

            <button
              className="icon-button"
              onClick={() => {
                setPeriod("Last 30 days");
                setActivePoint(null);
              }}
              title="Reset period"
            >
              <MoreHorizontal size={19} />
            </button>
          </div>

          <div className="performance-summary">
            <strong>{chartData.growth}</strong>
            <span>
              <TrendingUp size={14} /> Growth this period
            </span>
          </div>

          <div className="chart-area">
            <div className="chart-y-labels">
              <span>100k</span>
              <span>75k</span>
              <span>50k</span>
              <span>25k</span>
              <span>0</span>
            </div>

            <div className="chart-main">
              <div className="chart-grid-lines">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} />
                ))}
              </div>

              <svg
                viewBox="0 0 600 190"
                preserveAspectRatio="none"
                className="performance-svg"
                role="img"
                aria-label={`Growth performance chart for ${period}`}
              >
                <defs>
                  <linearGradient
                    id="chartFill"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#7da58a" stopOpacity=".25" />
                    <stop offset="100%" stopColor="#7da58a" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <polygon
                  points={areaPoints}
                  fill="url(#chartFill)"
                />

                <polyline
                  points={linePoints}
                  fill="none"
                  stroke="#47775b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />

                {chartPoints.map((point, index) => (
                  <g key={point.label}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={activePoint === index ? 7 : 4}
                      fill="#47775b"
                      stroke="#ffffff"
                      strokeWidth="2"
                      style={{ cursor: "pointer" }}
                      onMouseEnter={() => setActivePoint(index)}
                      onMouseLeave={() => setActivePoint(null)}
                    >
                      <title>
                        {point.label}: {point.value}% activity
                      </title>
                    </circle>
                  </g>
                ))}
              </svg>

              <div className="chart-x-labels">
                {chartData.labels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>

              {activePoint !== null && (
                <div className="chart-hover-info">
                  <strong>{chartPoints[activePoint].value}%</strong>
                  <span>{chartPoints[activePoint].label}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="card quick-actions-card">
          <div className="section-heading">
            <div>
              <h3 className="card-title">Quick actions</h3>
              <p className="card-description">
                Jump into what matters
              </p>
            </div>

            <Sparkles size={17} color="#bd9a5a" />
          </div>

          <div className="quick-action-list">
            <button onClick={() => navigate("/quby-studio")}>
              <span className="quick-action-icon green-bg">
                <Plus size={17} />
              </span>
              <span>
                <strong>Create a project</strong>
                <small>Start something new</small>
              </span>
              <ArrowUpRight size={16} />
            </button>

            <button onClick={() => navigate("/growth-missions")}>
              <span className="quick-action-icon gold-bg">
                <Target size={17} />
              </span>
              <span>
                <strong>Launch a mission</strong>
                <small>Set your next growth goal</small>
              </span>
              <ArrowUpRight size={16} />
            </button>

            <button onClick={() => navigate("/site-auditor")}>
              <span className="quick-action-icon blue-bg">
                <Globe size={17} />
              </span>
              <span>
                <strong>Audit your website</strong>
                <small>Check your online presence</small>
              </span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </section>
      </div>

      <section className="card activity-card">
        <div className="section-heading">
          <div>
            <h3 className="card-title">Recent activity</h3>
            <p className="card-description">
              The latest updates from your workspace
            </p>
          </div>

          <button
            className="text-action"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show less" : "View all"} <ArrowRight size={14} />
          </button>
        </div>

        <div className="activity-list">
          {visibleActivities.map((activity, index) => (
            <button
              className="activity-row"
              key={activity.title}
              onClick={() => navigate(activity.path)}
              style={{
                width: "100%",
                textAlign: "left",
                border: "none",
                background: "transparent",
                font: "inherit",
                color: "inherit",
                cursor: "pointer"
              }}
            >
              <div className="activity-dot">{index + 1}</div>

              <div className="activity-info">
                <strong>{activity.title}</strong>
                <span>{activity.detail}</span>
              </div>

              <span
                className={`activity-status ${
                  activity.status === "Active" ? "status-active" : ""
                }`}
              >
                {activity.status}
              </span>

              <ArrowUpRight size={15} />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
