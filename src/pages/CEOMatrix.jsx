
import { useState } from "react";
import {
  AreaChart, Area, LineChart, Line, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import {
  TrendingUp,  Users, Wallet, Target,
  BriefcaseBusiness, ArrowUpRight, ArrowDownRight,
  CalendarDays, Download, Sparkles, CircleCheck,
  AlertTriangle,  MoreHorizontal
} from "lucide-react";

const revenueData = {
  "7 Days": [
    { name: "Mon", revenue: 12000, expenses: 5000 },
    { name: "Tue", revenue: 14500, expenses: 6200 },
    { name: "Wed", revenue: 11000, expenses: 4800 },
    { name: "Thu", revenue: 18000, expenses: 7500 },
    { name: "Fri", revenue: 16000, expenses: 6800 },
    { name: "Sat", revenue: 22000, expenses: 9000 },
    { name: "Sun", revenue: 19500, expenses: 8200 }
  ],
  "30 Days": [
    { name: "Week 1", revenue: 42000, expenses: 18000 },
    { name: "Week 2", revenue: 58000, expenses: 24000 },
    { name: "Week 3", revenue: 51000, expenses: 22000 },
    { name: "Week 4", revenue: 73500, expenses: 31000 }
  ],
  "90 Days": [
    { name: "Oct", revenue: 145000, expenses: 62000 },
    { name: "Nov", revenue: 168000, expenses: 71000 },
    { name: "Dec", revenue: 214000, expenses: 89000 }
  ]
};

const customerData = [
  { name: "Jan", customers: 420 },
  { name: "Feb", customers: 510 },
  { name: "Mar", customers: 480 },
  { name: "Apr", customers: 620 },
  { name: "May", customers: 710 },
  { name: "Jun", customers: 680 },
  { name: "Jul", customers: 840 },
  { name: "Aug", customers: 920 },
  { name: "Sep", customers: 890 },
  { name: "Oct", customers: 1050 },
  { name: "Nov", customers: 1160 },
  { name: "Dec", customers: 1284 }
];

const revenueSources = [
  { name: "Products", value: 45, color: "#315b45" },
  { name: "Services", value: 30, color: "#8da18d" },
  { name: "Subscriptions", value: 15, color: "#c3a56b" },
  { name: "Others", value: 10, color: "#c9d2c7" }
];

const activities = [
  { title: "Monthly revenue target reached", detail: "Finance · 24 minutes ago", status: "success" },
  { title: "New customer registration", detail: "Customers · 1 hour ago", status: "success" },
  { title: "Website performance needs review", detail: "Website · 3 hours ago", status: "warning" },
  { title: "Marketing campaign is running", detail: "Marketing · 5 hours ago", status: "info" }
];

const priorities = [
  { title: "Review website conversion rate", category: "Website", priority: "High", color: "red" },
  { title: "Prepare monthly sales report", category: "Finance", priority: "Medium", color: "gold" },
  { title: "Plan next content campaign", category: "Marketing", priority: "Low", color: "green" }
];

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

function MetricCard({ title, value, change, icon: Icon, positive = true, note }) {
  return (
    <article className="ceo-metric-card">
      <div className="ceo-metric-top">
        <span>{title}</span>
        <div className="ceo-metric-icon"><Icon size={19} /></div>
      </div>
      <strong className="ceo-metric-value">{value}</strong>
      <div className="ceo-metric-bottom">
        <span className={positive ? "ceo-change positive" : "ceo-change negative"}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
        <span>{note}</span>
      </div>
    </article>
  );
}

export default function CEOMatrix() {
  const [period, setPeriod] = useState("30 Days");
  const [showAllActivities, setShowAllActivities] = useState(false);

  const currentData = revenueData[period];

  const totalRevenue = currentData.reduce((sum, item) => sum + item.revenue, 0);
  const totalExpenses = currentData.reduce((sum, item) => sum + item.expenses, 0);

  return (
    <div className="ceo-page">
      <header className="ceo-heading">
        <div>
          <div className="ceo-breadcrumb">QU BY INTELLIGENCE / EXECUTIVE OVERVIEW</div>
          <h1>CEO Matrix</h1>
          <p>Your business command centre. See the bigger picture, make better decisions.</p>
        </div>
        <div className="ceo-heading-actions">
          <button className="ceo-outline-button" onClick={() => window.print()}>
            <Download size={16} /> Export report
          </button>
          <button className="ceo-primary-button" onClick={() => alert("Demo: New business report created.")}>
            <Sparkles size={16} /> Generate report
          </button>
        </div>
      </header>

      <section className="ceo-welcome-banner">
        <div>
          <span className="ceo-banner-label">YOUR BUSINESS AT A GLANCE</span>
          <h2>Good business is built on <em>clear decisions.</em></h2>
          <p>Here is what is happening across your business today.</p>
        </div>
        <div className="ceo-banner-status">
          <span className="ceo-live-dot" />
          Demo workspace active
          <span className="ceo-banner-date"><CalendarDays size={14} /> December 2026</span>
        </div>
      </section>

      <section className="ceo-metrics-grid">
        <MetricCard title="Total Revenue" value="₹1,24,500" change="+12.8%" note="vs last month" icon={Wallet}/>
        <MetricCard title="Active Customers" value="1,284" change="+8.4%" note="vs last month" icon={Users}/>
        <MetricCard title="Conversion Rate" value="4.8%" change="+0.6%" note="vs last month" icon={Target}/>
        <MetricCard title="Active Projects" value="12" change="+2" note="this month" icon={BriefcaseBusiness}/>
      </section>

      <section className="ceo-main-grid">
        <article className="ceo-panel ceo-revenue-panel">
          <div className="ceo-panel-heading">
            <div>
              <span className="ceo-section-label">FINANCIAL PERFORMANCE</span>
              <h3>Revenue overview</h3>
              <p>Revenue and expenses across your selected period.</p>
            </div>
            <select value={period} onChange={(e) => setPeriod(e.target.value)} className="ceo-period-select">
              <option>7 Days</option>
              <option>30 Days</option>
              <option>90 Days</option>
            </select>
          </div>

          <div className="ceo-chart-summary">
            <div>
              <span>Total revenue</span>
              <strong>{formatCurrency(totalRevenue)}</strong>
            </div>
            <div>
              <span>Total expenses</span>
              <strong>{formatCurrency(totalExpenses)}</strong>
            </div>
            <div>
              <span>Net balance</span>
              <strong className="ceo-net-value">{formatCurrency(totalRevenue - totalExpenses)}</strong>
            </div>
          </div>

          <div className="ceo-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#527a5e" stopOpacity={0.24}/>
                    <stop offset="95%" stopColor="#527a5e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c3a56b" stopOpacity={0.18}/>
                    <stop offset="95%" stopColor="#c3a56b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--ceo-grid)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--ceo-muted)", fontSize: 12 }} dy={10}/>
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--ceo-muted)", fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} width={48}/>
                <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ borderRadius: 12, border: "1px solid var(--ceo-border)", background: "var(--ceo-tooltip)", color: "var(--ceo-text)" }}/>
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#527a5e" strokeWidth={2.5} fill="url(#revenueFill)"/>
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#c3a56b" strokeWidth={2} fill="url(#expenseFill)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="ceo-chart-legend">
            <span><i className="legend-revenue"/> Revenue</span>
            <span><i className="legend-expenses"/> Expenses</span>
          </div>
        </article>

        <article className="ceo-panel ceo-health-panel">
          <div className="ceo-panel-heading">
            <div>
              <span className="ceo-section-label">BUSINESS STATUS</span>
              <h3>Business health</h3>
              <p>Your overall performance snapshot.</p>
            </div>
            <MoreHorizontal size={20}/>
          </div>

          <div className="ceo-health-score">
            <div className="ceo-score-ring">
              <svg viewBox="0 0 150 150">
                <circle cx="75" cy="75" r="61" className="ceo-score-track"/>
                <circle cx="75" cy="75" r="61" className="ceo-score-progress"/>
              </svg>
              <div>
                <strong>86</strong>
                <span>out of 100</span>
              </div>
            </div>
            <div className="ceo-health-caption">
              <span className="ceo-health-good">Healthy</span>
              <p>Your business is performing well. A few areas need attention.</p>
            </div>
          </div>

          <div className="ceo-health-list">
            <div><span><i className="health-dot green"/> Revenue growth</span><strong>92%</strong></div>
            <div><span><i className="health-dot green"/> Customer retention</span><strong>84%</strong></div>
            <div><span><i className="health-dot gold"/> Marketing reach</span><strong>68%</strong></div>
            <div><span><i className="health-dot green"/> Operations</span><strong>90%</strong></div>
          </div>
        </article>
      </section>

      <section className="ceo-secondary-grid">
        <article className="ceo-panel ceo-customer-panel">
          <div className="ceo-panel-heading">
            <div>
              <span className="ceo-section-label">CUSTOMER INTELLIGENCE</span>
              <h3>Customer growth</h3>
              <p>Monthly customer acquisition trend.</p>
            </div>
            <span className="ceo-small-pill"><TrendingUp size={13}/> +18.6%</span>
          </div>
          <div className="ceo-customer-total">
            <strong>1,284</strong>
            <span>Total customers</span>
          </div>
          <div className="ceo-customer-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerData} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid stroke="var(--ceo-grid)" vertical={false}/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--ceo-muted)", fontSize: 10 }}/>
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--ceo-muted)", fontSize: 10 }}/>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--ceo-border)", background: "var(--ceo-tooltip)" }}/>
                <Line type="monotone" dataKey="customers" name="Customers" stroke="#527a5e" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ceo-panel ceo-sources-panel">
          <div className="ceo-panel-heading">
            <div>
              <span className="ceo-section-label">REVENUE BREAKDOWN</span>
              <h3>Revenue sources</h3>
              <p>Where your business income comes from.</p>
            </div>
          </div>
          <div className="ceo-sources-content">
            <div className="ceo-donut">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={revenueSources} dataKey="value" nameKey="name" innerRadius={53} outerRadius={76} paddingAngle={3} stroke="none">
                    {revenueSources.map((entry) => <Cell key={entry.name} fill={entry.color}/>)}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`}/>
                </PieChart>
              </ResponsiveContainer>
              <div className="ceo-donut-label"><strong>100%</strong><span>Total</span></div>
            </div>
            <div className="ceo-source-legend">
              {revenueSources.map((source) => (
                <div key={source.name}>
                  <span><i style={{ background: source.color }}/>{source.name}</span>
                  <strong>{source.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="ceo-bottom-grid">
        <article className="ceo-panel">
          <div className="ceo-panel-heading">
            <div>
              <span className="ceo-section-label">NEEDS YOUR ATTENTION</span>
              <h3>Priority actions</h3>
              <p>Focus on these business priorities next.</p>
            </div>
            <button className="ceo-view-all" onClick={() => alert("Demo: Opening all priorities.")}>View all <ArrowUpRight size={14}/></button>
          </div>
          <div className="ceo-priority-list">
            {priorities.map((item) => (
              <div className="ceo-priority-row" key={item.title}>
                <div className={`ceo-priority-icon ${item.color}`}>
                  {item.color === "red" ? <AlertTriangle size={17}/> : <Target size={17}/>}
                </div>
                <div className="ceo-priority-info">
                  <strong>{item.title}</strong>
                  <span>{item.category}</span>
                </div>
                <span className={`ceo-priority-tag ${item.color}`}>{item.priority}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="ceo-panel">
          <div className="ceo-panel-heading">
            <div>
              <span className="ceo-section-label">WORKSPACE TIMELINE</span>
              <h3>Recent activity</h3>
              <p>Latest updates across your business.</p>
            </div>
            <button className="ceo-view-all" onClick={() => setShowAllActivities(!showAllActivities)}>
              {showAllActivities ? "Show less" : "View all"} <ArrowUpRight size={14}/>
            </button>
          </div>
          <div className="ceo-activity-list">
            {(showAllActivities ? [...activities, ...activities] : activities).map((activity, index) => (
              <div className="ceo-activity-row" key={`${activity.title}-${index}`}>
                <div className={`ceo-activity-icon ${activity.status}`}>
                  {activity.status === "warning" ? <AlertTriangle size={15}/> : <CircleCheck size={15}/>}
                </div>
                <div>
                  <strong>{activity.title}</strong>
                  <span>{activity.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <div className="ceo-demo-note">
        <Sparkles size={15}/>
        This dashboard uses illustrative demo data. It is not connected to a live business database.
      </div>
    </div>
  );
}
