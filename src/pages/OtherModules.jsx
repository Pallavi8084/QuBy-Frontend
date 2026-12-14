
import { useState } from "react";
import {
  Globe, FileText, BrainCircuit, TrendingUp, Image,
  Target, Radar, ShieldCheck, Wallet, Users, Plus,
  Search, CheckCircle2, Clock3, ArrowUpRight,
  CalendarDays, Zap, Eye, MoreHorizontal,
  Building2, CreditCard, Activity, Save,
  ChevronRight, Sparkles
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis,
  YAxis, CartesianGrid, Tooltip
} from "recharts";

const revenue = [
  { name: "Jan", value: 32 }, { name: "Feb", value: 45 },
  { name: "Mar", value: 38 }, { name: "Apr", value: 58 },
  { name: "May", value: 52 }, { name: "Jun", value: 72 },
  { name: "Jul", value: 65 }, { name: "Aug", value: 88 }
];

const sampleRows = [
  { name: "Website redesign", status: "In progress", date: "Today" },
  { name: "Marketing campaign", status: "Completed", date: "Yesterday" },
  { name: "Customer research", status: "Pending", date: "Tomorrow" },
  { name: "SEO optimization", status: "In progress", date: "Dec 18" }
];


function Header({ eyebrow, title, desc, action = "Create New" }) {
  const [showModal, setShowModal] = useState(false);
  const [itemName, setItemName] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSuccess(false);
    setItemName("");
  };

  return (
    <>
      <div className="ceo-page-heading">
        <div>
          <span className="ceo-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{desc}</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => setShowModal(true)}
        >
          <Plus size={16} /> {action}
        </button>
      </div>

      {showModal && (
        <div className="demo-modal-overlay" onClick={closeModal}>
          <div
            className="demo-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="demo-modal-close" onClick={closeModal}>
              ×
            </button>

            {success ? (
              <div className="demo-success">
                <CheckCircle2 size={42} />
                <h2>Action completed!</h2>
                <p>
                  Your {action.toLowerCase()} request has been
                  completed successfully in this demo.
                </p>
                <button className="btn-primary" onClick={closeModal}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="ceo-eyebrow">DEMO WORKSPACE</span>
                <h2>{action}</h2>
                <p className="demo-modal-desc">
                  Enter the details below to continue.
                </p>

                <form onSubmit={handleSubmit}>
                  <label>
                    Name / Title
                    <input
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      placeholder="Enter a name or title..."
                      required
                    />
                  </label>

                  <div className="demo-modal-actions">
                    <button
                      type="button"
                      className="demo-cancel"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Continue <ArrowUpRight size={15} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}


function Card({ title, subtitle, children, extra }) {
  return (
    <section className="ceo-panel">
      <div className="ceo-panel-heading">
        <div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>
        {extra}
      </div>
      {children}
    </section>
  );
}

function Metric({ icon: Icon, label, value, change }) {
  return (
    <div className="ceo-metric-card">
      <div className="ceo-metric-top">
        <span className="ceo-metric-icon"><Icon size={19} /></span>
        <span className="ceo-change positive"><ArrowUpRight size={14} /> {change}</span>
      </div>
      <p>{label}</p><h2>{value}</h2>
      <span className="ceo-metric-caption">Compared to last month</span>
    </div>
  );
}

function Chart({ data = revenue, color = "#668c70" }) {
  return (
    <div style={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="moduleGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={3}
            fill="url(#moduleGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function Rows({ rows = sampleRows }) {
  return (
    <div className="other-rows">
      {rows.map((row, i) => (
        <div className="other-row" key={i}>
          <div className="other-row-icon"><FileText size={17} /></div>
          <div className="other-row-main"><strong>{row.name}</strong><span>{row.date}</span></div>
          <span className={`other-status ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</span>
          <ChevronRight size={16} />
        </div>
      ))}
    </div>
  );
}

function Progress({ label, value, color = "#668c70" }) {
  return (
    <div className="other-progress">
      <div><span>{label}</span><strong>{value}%</strong></div>
      <div className="other-progress-track"><span style={{ width: `${value}%`, background: color }} /></div>
    </div>
  );
}

// 1. QUBY STUDIO

export function QuByStudio() {
  const [tab, setTab] = useState("All projects");
  const [notice, setNotice] = useState("");
  const [menu, setMenu] = useState(null);

  const [projects, setProjects] = useState([
    { id: 1, name: "Main Business Website", type: "Website", status: "Published", color: "#dce9df" },
    { id: 2, name: "Product Landing Page", type: "Landing page", status: "Draft", color: "#e9e1d4" },
    { id: 3, name: "Brand Portfolio", type: "Portfolio", status: "In progress", color: "#e4e0ed" }
  ]);

  const createProject = () => {
    const newProject = {
      id: Date.now(),
      name: `New Project ${projects.length + 1}`,
      type: "Website",
      status: "Draft",
      color: "#dce9df"
    };

    setProjects(old => [...old, newProject]);
    setTab("All projects");
    setNotice("New project created successfully!");
  };

  const archiveProject = (id) => {
    setProjects(old => old.filter(project => project.id !== id));
    setMenu(null);
    setNotice("Project archived successfully!");
  };

  const filteredProjects = projects.filter(project =>
    tab === "All projects" ||
    (tab === "Websites" && project.type === "Website") ||
    (tab === "Landing pages" && project.type === "Landing page") ||
    (tab === "Drafts" && project.status === "Draft")
  );

  return (
    <div className="other-module">
      <Header
        eyebrow="DIGITAL WORKSPACE"
        title="QuBy Studio"
        desc="Design, build and manage your digital presence."
        action="New Project"
      />

      {notice && (
        <div className="other-demo-notice">
          <CheckCircle2 size={17} />
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}

      <div className="other-studio-hero">
        <div>
          <span>YOUR CREATIVE SPACE</span>
          <h2>Bring your next big idea to life.</h2>
          <p>
            Create beautiful digital experiences with your workspace.
          </p>
          <button className="btn-primary" onClick={createProject}>
            <Plus size={16} /> Start creating
          </button>
        </div>

        <div className="other-studio-art">
          <Globe size={82} strokeWidth={1} />
          <Sparkles size={30} />
        </div>
      </div>

      <div className="other-tabs">
        {["All projects", "Websites", "Landing pages", "Drafts"].map(t => (
          <button
            className={tab === t ? "active" : ""}
            onClick={() => setTab(t)}
            key={t}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="other-project-grid">
        {filteredProjects.map(project => (
          <div className="other-project-card" key={project.id}>
            <div
              className="other-project-preview"
              style={{ background: project.color }}
            >
              <Globe size={38} />
            </div>

            <div>
              <span>{project.type}</span>
              <h3>{project.name}</h3>
              <small>{project.status}</small>
            </div>

            <button
              className="other-project-menu-btn"
              onClick={() =>
                setMenu(menu === project.id ? null : project.id)
              }
            >
              <MoreHorizontal size={20} />
            </button>

            {menu === project.id && (
              <div className="other-project-menu">
                <button onClick={() => {
                  setNotice(`Viewing ${project.name} in demo mode.`);
                  setMenu(null);
                }}>
                  <Eye size={14} /> View details
                </button>

                <button onClick={() => {
                  setNotice(`Project: ${project.name}`);
                  setMenu(null);
                }}>
                  <FileText size={14} /> Project information
                </button>

                <button
                  className="archive-action"
                  onClick={() => archiveProject(project.id)}
                >
                  <MoreHorizontal size={14} /> Archive project
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="other-empty-state">
          <Globe size={30} />
          <h3>No projects found</h3>
          <p>Create a new project to get started.</p>
          <button className="btn-primary" onClick={createProject}>
            <Plus size={15} /> Create project
          </button>
        </div>
      )}
    </div>
  );
}


// 2. START MY BUSINESS
export function StartBusiness() {
  const steps = ["Choose your business idea", "Create your brand identity", "Set up your website", "Complete legal essentials", "Launch your business"];
  const [done, setDone] = useState([true, true, false, false, false]);
  return <div className="other-module">
    <Header eyebrow="STARTUP LAUNCHPAD" title="Start My Business" desc="Your guided roadmap from idea to launch." action="Add a step" />
    <div className="other-metric-grid"><Metric icon={CheckCircle2} label="Completed steps" value={`${done.filter(Boolean).length}/5`} change="40%" /><Metric icon={Target} label="Launch progress" value={`${Math.round(done.filter(Boolean).length / 5 * 100)}%`} change="On track" /><Metric icon={Clock3} label="Estimated timeline" value="21 days" change="Planning" /></div>
    <Card title="Your launch checklist" subtitle="Complete each milestone to move forward.">
      {steps.map((s, i) => <label className="other-check-row" key={s}><input type="checkbox" checked={done[i]} onChange={() => setDone(old => old.map((v, j) => j === i ? !v : v))} /><span className={done[i] ? "completed" : ""}>{s}</span><small>Step {i + 1}</small></label>)}
    </Card>
    <div className="other-two-col"><Card title="Startup readiness"><Progress label="Business planning" value={80} /><Progress label="Brand identity" value={60} /><Progress label="Digital presence" value={25} /></Card><Card title="QuBy's recommendation"><div className="other-tip"><Sparkles size={23} /><div><strong>Focus on your digital presence next.</strong><p>Build your website and set up your business profile before launch.</p></div></div></Card></div>
  </div>;
}

// 3. QUBY BRAIN
export function QuByBrain() {
  const [query, setQuery] = useState("");
  const docs = ["Business Strategy 2026", "Customer Research Notes", "Brand Guidelines", "Marketing Playbook"];
  return <div className="other-module">
    <Header eyebrow="KNOWLEDGE INTELLIGENCE" title="QuBy Brain" desc="Your searchable business knowledge hub." action="Upload document" />
    <div className="other-brain-hero"><BrainCircuit size={43} /><div><h2>Your business knowledge, connected.</h2><p>Find documents, notes and ideas from one place.</p></div></div>
    <div className="other-search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your knowledge base..." /></div>
    <div className="other-metric-grid"><Metric icon={FileText} label="Documents" value="128" change="+12" /><Metric icon={BrainCircuit} label="Knowledge topics" value="36" change="+4" /><Metric icon={Zap} label="AI searches" value="246" change="+18%" /></div>
    <Card title="Recent knowledge" subtitle="Your recently added resources"><Rows rows={docs.filter(d => d.toLowerCase().includes(query.toLowerCase())).map((d, i) => ({ name: d, date: `${i + 1} days ago`, status: "Completed" }))} /></Card>
  </div>;
}

// 4. SECTOR ENGINE
export function SectorEngine() {
  const sectors = [{ name: "Technology", value: 86 }, { name: "Retail", value: 68 }, { name: "Healthcare", value: 74 }, { name: "Education", value: 59 }, { name: "Finance", value: 79 }];
  return <div className="other-module">
    <Header eyebrow="MARKET INTELLIGENCE" title="Sector Engine" desc="Explore industry trends and identify market opportunities." action="Explore sectors" />
    <div className="other-metric-grid"><Metric icon={Building2} label="Sectors tracked" value="24" change="+3" /><Metric icon={TrendingUp} label="Market outlook" value="Positive" change="+8.4%" /><Metric icon={Target} label="Opportunities" value="18" change="+5" /></div>
<div className="other-two-col">
  <Card title="Sector performance" subtitle="Market opportunity index">
    <div style={{ height: 270 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sectors} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" width={90} />
          <Tooltip />
          <Bar dataKey="value" fill="#668c70" radius={[0, 7, 7, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>

  <Card title="Emerging opportunities">
    <Rows
      rows={["AI & Automation", "Sustainable products", "Digital healthcare", "Creator economy"].map((name) => ({
        name,
        date: "High potential",
        status: "Completed"
      }))}
    />
  </Card>
</div>  </div>;
}

// 5. AI MEDIA & AUTO-POST
export function AIMedia() {
  const [view, setView] = useState("Calendar");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return <div className="other-module">
    <Header eyebrow="CONTENT COMMAND CENTER" title="AI Media & Auto-Post" desc="Plan, create and schedule content across your channels." action="Create post" />
    <div className="other-metric-grid"><Metric icon={Image} label="Content created" value="48" change="+16%" /><Metric icon={CalendarDays} label="Scheduled posts" value="12" change="+4" /><Metric icon={TrendingUp} label="Engagement" value="8.6%" change="+2.1%" /></div>
    <div className="other-tabs">{["Calendar", "Content queue"].map(t => <button className={view === t ? "active" : ""} onClick={() => setView(t)} key={t}>{t}</button>)}</div>
    {view === "Calendar" ? <Card title="December content calendar" subtitle="Your weekly publishing schedule"><div className="other-calendar">{days.map((d, i) => <div key={d}><strong>{d}</strong><span>{15 + i}</span><small>{i % 2 === 0 ? "Post scheduled" : "Available"}</small></div>)}</div></Card> : <Card title="Content queue"><Rows /></Card>}
    <div className="other-two-col"><Card title="Content performance"><Chart /></Card><Card title="AI content ideas"><Rows rows={["Behind the scenes reel", "Customer success story", "Product spotlight"].map(n => ({ name: n, date: "AI suggestion", status: "Pending" }))} /></Card></div>
  </div>;
}

// 6. ANALYTICS & SPEED
export function AnalyticsSpeed() {
  return <div className="other-module">
    <Header eyebrow="PERFORMANCE INTELLIGENCE" title="Analytics & Speed" desc="Understand your traffic, conversions and website performance." action="Export report" />
    <div className="other-metric-grid"><Metric icon={Eye} label="Total visitors" value="24.8K" change="+18.2%" /><Metric icon={Target} label="Conversion rate" value="4.82%" change="+0.8%" /><Metric icon={Clock3} label="Avg. load time" value="1.4s" change="-0.3s" /><Metric icon={Users} label="Active users" value="1,284" change="+12%" /></div>
    <Card title="Traffic overview" subtitle="Website visitor trend"><Chart /></Card>
    <div className="other-two-col"><Card title="Traffic sources"><Rows rows={["Organic search", "Social media", "Direct traffic", "Referral"].map((n, i) => ({ name: n, date: `${[42, 28, 18, 12][i]}% of traffic`, status: "Completed" }))} /></Card><Card title="Website health"><Progress label="Performance" value={92} /><Progress label="Accessibility" value={88} /><Progress label="SEO" value={84} /><Progress label="Best practices" value={96} /></Card></div>
  </div>;
}

// 7. PAID ADS LAB
export function PaidAds() {
  const [campaigns, setCampaigns] = useState(["Winter Sale Campaign", "Brand Awareness", "Lead Generation"]);
  return <div className="other-module">
    <Header eyebrow="ADVERTISING WORKSPACE" title="Paid Ads Lab" desc="Manage campaigns, budgets and advertising performance." action="New campaign" />
    <div className="other-metric-grid"><Metric icon={Wallet} label="Total ad spend" value="₹42,500" change="+12%" /><Metric icon={Users} label="Reach" value="86.4K" change="+22%" /><Metric icon={Target} label="Conversions" value="1,248" change="+16%" /><Metric icon={TrendingUp} label="ROAS" value="3.8x" change="+0.6x" /></div>
    <Card title="Campaign performance" subtitle="Ad spend and campaign results"><Chart /></Card>
    <Card title="Active campaigns" extra={<button className="other-text-button" onClick={() => setCampaigns([...campaigns, `New Campaign ${campaigns.length + 1}`])}><Plus size={15} /> Add campaign</button>}>
      <Rows rows={campaigns.map((n, i) => ({ name: n, date: `₹${(i + 1) * 8500} budget`, status: i === 1 ? "Pending" : "Completed" }))} />
    </Card>
  </div>;
}

// 8. GROWTH MISSIONS
export function GrowthMissions() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Improve website SEO", status: "To do" },
    { id: 2, title: "Launch social campaign", status: "In progress" },
    { id: 3, title: "Collect customer feedback", status: "Done" },
    { id: 4, title: "Optimize landing page", status: "To do" }
  ]);
  const move = id => setTasks(old => old.map(t => t.id === id ? { ...t, status: t.status === "To do" ? "In progress" : t.status === "In progress" ? "Done" : "To do" } : t));
  return <div className="other-module">
    <Header eyebrow="BUSINESS GROWTH" title="Growth Missions" desc="Turn business goals into actionable missions." action="New mission" />
    <div className="other-metric-grid"><Metric icon={Target} label="Active missions" value="08" change="+2" /><Metric icon={CheckCircle2} label="Completed" value="24" change="+6" /><Metric icon={TrendingUp} label="Growth score" value="78/100" change="+8" /></div>
    <Card title="Mission board" subtitle="Click a task to move it to the next stage">
      <div className="other-kanban">{["To do", "In progress", "Done"].map(status => <div className="other-kanban-col" key={status}><h4>{status} <span>{tasks.filter(t => t.status === status).length}</span></h4>{tasks.filter(t => t.status === status).map(t => <button className="other-task-card" onClick={() => move(t.id)} key={t.id}><strong>{t.title}</strong><small>Click to update status</small><ChevronRight size={15} /></button>)}</div>)}</div>
    </Card>
  </div>;
}

// 9. COMPETITOR RADAR
export function CompetitorRadar() {
  const competitors = [{ name: "Your brand", value: 88 }, { name: "Competitor A", value: 74 }, { name: "Competitor B", value: 65 }, { name: "Competitor C", value: 59 }];
  return <div className="other-module">
    <Header eyebrow="COMPETITIVE INTELLIGENCE" title="Competitor Radar" desc="Monitor competitors and discover your market advantage." action="Add competitor" />
    <div className="other-metric-grid"><Metric icon={Radar} label="Tracked competitors" value="12" change="+2" /><Metric icon={TrendingUp} label="Your market score" value="88/100" change="+6" /><Metric icon={Target} label="Opportunities found" value="09" change="+3" /></div>
    <div className="other-two-col"><Card title="Competitive score" subtitle="Illustrative market comparison"><div style={{ height: 260 }}><ResponsiveContainer><BarChart data={competitors}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#668c70" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></Card><Card title="Market insights"><Rows rows={["Strong brand visibility", "Competitor pricing gap", "Growing search demand", "Content opportunity"].map(n => ({ name: n, date: "Insight detected", status: "Completed" }))} /></Card></div>
  </div>;
}

// 10. SITE & SAFE AUDITOR
export function SiteAuditor() {
  const issues = [{ name: "Missing meta descriptions", type: "SEO", status: "Pending" }, { name: "Broken internal links", type: "Technical", status: "Pending" }, { name: "SSL certificate", type: "Security", status: "Completed" }, { name: "Mobile responsiveness", type: "Usability", status: "Completed" }];
  return <div className="other-module">
    <Header eyebrow="WEBSITE HEALTH CENTER" title="Site & Safe Auditor" desc="Review website security, SEO and technical health." action="Run audit" />
    <div className="other-audit-score"><div className="other-score-circle"><strong>86</strong><span>/100</span></div><div><span className="ceo-eyebrow">OVERALL WEBSITE HEALTH</span><h2>Your website is looking healthy.</h2><p>Some improvements can help your website perform even better.</p></div></div>
    <div className="other-metric-grid"><Metric icon={Search} label="SEO score" value="82/100" change="+4" /><Metric icon={ShieldCheck} label="Security" value="96/100" change="+2" /><Metric icon={Zap} label="Performance" value="88/100" change="+6" /></div>
    <Card title="Audit findings" subtitle="Sample audit results"><Rows rows={issues} /></Card>
  </div>;
}

// 11. BUSINESS SETTINGS
export function BusinessSettings() {
  const [business, setBusiness] = useState("My Business");
  const [email, setEmail] = useState("hello@mybusiness.com");
  const [saved, setSaved] = useState(false);
  return <div className="other-module">
    <Header eyebrow="WORKSPACE PREFERENCES" title="Business Settings" desc="Manage your business profile and workspace preferences." action="Save changes" />
    <div className="other-settings-layout"><div className="other-settings-nav">{["Business profile", "Workspace", "Notifications", "Integrations", "Security"].map((n, i) => <button className={i === 0 ? "active" : ""} key={n}>{n}</button>)}</div>
    <Card title="Business profile" subtitle="Basic information about your business">
      <div className="other-form"><label>Business name<input value={business} onChange={e => setBusiness(e.target.value)} /></label><label>Business email<input value={email} onChange={e => setEmail(e.target.value)} /></label><label>Business category<select><option>Technology</option><option>Retail</option><option>Services</option><option>Education</option></select></label><label>Website URL<input placeholder="https://yourwebsite.com" /></label><button className="btn-primary" onClick={() => setSaved(true)}><Save size={16} /> Save profile</button>{saved && <p className="other-success">Profile saved in this demo.</p>}</div>
    </Card></div>
  </div>;
}

// 12. CREDIT WALLET

export function CreditWallet() {
  const [currency, setCurrency] = useState("USD");
  const [balance, setBalance] = useState(0);
  const [claimed, setClaimed] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [notice, setNotice] = useState("");

  const rates = {
    USD: { rate: 1, symbol: "$" },
    INR: { rate: 83, symbol: "₹" },
    EUR: { rate: 0.92, symbol: "€" },
    GBP: { rate: 0.79, symbol: "£" }
  };

  const plans = [
    {
      name: "Launch Pack",
      price: 5,
      credits: 500,
      description: "For solo founders validating 1–2 ventures",
      features: [
        "Unlimited deployed businesses",
        "HD 1080p Studio Graphics",
        "720p / 1080p Reels Forge & Lyria Audio",
        "Live GA4, Search Console & PageSpeed",
        "All 5 Sector Engines + 3x transparent metering"
      ]
    },
    {
      name: "Operator Pack",
      price: 22,
      credits: 2500,
      description: "For scaling agencies & multi-brand founders",
      popular: true,
      features: [
        "Unlimited deployed businesses",
        "HD 1080p Studio Graphics + Competitor Style Spy",
        "720p / 1080p Reels Forge",
        "Direct Instagram & X Auto-Post",
        "Live GA4, GSC & PageSpeed + Fleet Leaderboard"
      ]
    },
    {
      name: "Fleet Command Pack",
      price: 79,
      credits: 10000,
      description: "For high-volume studios & venture portfolios",
      features: [
        "Unlimited deployed businesses & agencies",
        "HD 1080p Studio Graphics + Bulk 14-Day Sprints",
        "720p / 1080p Reels Forge at portfolio scale",
        "Direct Instagram & X Auto-Post + Smart Auto Shield",
        "Live GA4, GSC & PageSpeed + CSV Ledger Exports"
      ]
    }
  ];

  const formatPrice = (usd) => {
    const converted = usd * rates[currency].rate;
    return `${rates[currency].symbol}${converted.toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;
  };

  const claimCredits = () => {
    if (claimed) return;

    setBalance(old => old + 50);
    setClaimed(true);
    setTransactions(old => [
      {
        name: "50 Free Welcome Credits",
        date: "Just now",
        amount: "+50 VC",
        status: "Completed"
      },
      ...old
    ]);
    setNotice("50 welcome credits added to your wallet!");
  };

  const purchaseCredits = () => {
    if (!selectedPlan) return;

    setBalance(old => old + selectedPlan.credits);
    setTransactions(old => [
      {
        name: selectedPlan.name,
        date: "Just now",
        amount: `+${selectedPlan.credits.toLocaleString()} VC`,
        status: "Demo purchase"
      },
      ...old
    ]);
    setNotice(
      `${selectedPlan.credits.toLocaleString()} VC added in demo mode. No payment was made.`
    );
    setSelectedPlan(null);
  };

  return (
    <div className="other-module">
      <div className="ceo-page-heading">
        <div>
          <span className="ceo-eyebrow">BILLING & VENTURE CREDITS</span>
          <h1>Credit Wallet</h1>
          <p>Transparent pay-as-you-grow credits. Unlimited businesses, zero seat taxes.</p>
        </div>

        <select
          className="wallet-currency-select"
          value={currency}
          onChange={e => setCurrency(e.target.value)}
        >
          <option value="USD">USD ($)</option>
          <option value="INR">INR (₹)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </select>
      </div>

      {notice && (
        <div className="other-demo-notice">
          <CheckCircle2 size={17} />
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}

      <div className="wallet-main-hero">
        <div>
          <span className="wallet-overline">AVAILABLE VENTURE CREDITS</span>
          <h2>{balance.toLocaleString()} <small>VC</small></h2>
          <p>Use credits when AI engines generate assets or execute heavy crawls.</p>
          <div className="wallet-hero-actions">
            <button
              className="btn-primary"
              onClick={() => document.getElementById("wallet-pricing")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Plus size={16} /> Get more credits
            </button>
            {!claimed && (
              <button className="wallet-free-button" onClick={claimCredits}>
                <Sparkles size={16} /> Claim 50 free VC
              </button>
            )}
          </div>
        </div>
        <div className="wallet-hero-icon">
          <Wallet size={65} strokeWidth={1.2} />
          <Sparkles size={23} />
        </div>
      </div>

      <div className="other-metric-grid">
        <Metric icon={Wallet} label="Available balance" value={`${balance.toLocaleString()} VC`} change="Wallet balance" />
        <Metric icon={Zap} label="Credits used" value="0 VC" change="Demo account" />
        <Metric icon={CreditCard} label="Credits purchased" value="0 VC" change="This session" />
        <Metric icon={Activity} label="Billing model" value="Pay as you grow" change="No seat taxes" />
      </div>

      <section className="wallet-welcome-section">
        <div className="wallet-section-heading">
          <div>
            <span className="ceo-eyebrow">NEW ACCOUNT BENEFITS</span>
            <h2>What your 50 free welcome credits unlock</h2>
            <p>Explore QuBy OS before purchasing a credit pack.</p>
          </div>
          <span className="wallet-free-badge">50 VC FREE</span>
        </div>

        <div className="wallet-benefit-grid">
          {[
            ["Full Site & GEO Audit", "SEO + AI-search score + llms.txt", "Free audit"],
            ["Auto Brand DNA Lock", "Colors, voice & sector archetype", "Brand setup"],
            ["Pro 1:1 HD Graphics", "1080 × 1080 studio posts", "8 VC each"],
            ["Competitor Radar", "Web + Instagram rival intelligence", "Explore"],
            ["Live PageSpeed & Voice", "5 minutes per day of free QuBy Live Voice", "Daily access"]
          ].map(([title, desc, tag]) => (
            <div className="wallet-benefit-card" key={title}>
              <span><CheckCircle2 size={18} /></span>
              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
                <small>{tag}</small>
              </div>
            </div>
          ))}
        </div>

        {!claimed ? (
          <button className="btn-primary" onClick={claimCredits}>
            <Sparkles size={16} /> Claim 50 Free Welcome Credits
          </button>
        ) : (
          <p className="wallet-claimed-message">
            <CheckCircle2 size={16} /> Your welcome credits have been claimed.
          </p>
        )}
      </section>

      <section id="wallet-pricing" className="wallet-pricing-section">
        <div className="wallet-section-heading">
          <div>
            <span className="ceo-eyebrow">SIMPLE & TRANSPARENT PRICING</span>
            <h2>Choose your Venture Credit pack</h2>
            <p>Unlimited deployed businesses. Zero seat taxes.</p>
          </div>
        </div>

        <div className="wallet-plan-grid">
          {plans.map(plan => (
            <div
              className={`wallet-plan-card ${plan.popular ? "popular" : ""}`}
              key={plan.name}
            >
              {plan.popular && (
                <span className="wallet-popular-label">MOST POPULAR</span>
              )}

              <h3>{plan.name}</h3>
              <p className="wallet-plan-description">{plan.description}</p>

              <div className="wallet-plan-price">
                <strong>{formatPrice(plan.price)}</strong>
                <span>/ {plan.credits.toLocaleString()} VC</span>
              </div>

              <div className="wallet-plan-divider" />

              <ul>
                {plan.features.map(feature => (
                  <li key={feature}>
                    <CheckCircle2 size={15} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={plan.popular ? "btn-primary" : "wallet-plan-button"}
                onClick={() => setSelectedPlan(plan)}
              >
                Start Free (50 VC Included)
                <ArrowUpRight size={15} />
              </button>
            </div>
          ))}
        </div>
        <p className="wallet-currency-note">
          Currency conversions are illustrative demo estimates. Actual checkout pricing may vary.
        </p>
      </section>

      <Card title="Transparent credit usage" subtitle="Example metering for common QuBy actions">
        <div className="wallet-meter-list">
          {[
            ["Pro 1:1 HD Graphics", "8 VC"],
            ["Full Site & GEO Audit", "Free welcome benefit"],
            ["Competitor Radar", "Included in welcome benefits"],
            ["Heavy crawls and AI generation", "Metered by usage"]
          ].map(([name, cost]) => (
            <div className="wallet-meter-row" key={name}>
              <span>{name}</span>
              <strong>{cost}</strong>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Recent transactions" subtitle="Your wallet activity in this demo session">
        {transactions.length === 0 ? (
          <div className="other-empty-state">
            <Wallet size={28} />
            <h3>No transactions yet</h3>
            <p>Your credit activity will appear here.</p>
          </div>
        ) : (
          <div className="wallet-transaction-list">
            {transactions.map((transaction, index) => (
              <div className="wallet-transaction-row" key={`${transaction.name}-${index}`}>
                <span className="wallet-transaction-icon">
                  <CreditCard size={17} />
                </span>
                <div>
                  <strong>{transaction.name}</strong>
                  <small>{transaction.date} · {transaction.status}</small>
                </div>
                <b>{transaction.amount}</b>
              </div>
            ))}
          </div>
        )}
      </Card>

      {selectedPlan && (
        <div className="demo-modal-overlay" onClick={() => setSelectedPlan(null)}>
          <div className="demo-modal wallet-purchase-modal" onClick={e => e.stopPropagation()}>
            <button className="demo-modal-close" onClick={() => setSelectedPlan(null)}>×</button>
            <span className="ceo-eyebrow">DEMO CHECKOUT</span>
            <h2>{selectedPlan.name}</h2>
            <p className="demo-modal-desc">
              You selected {selectedPlan.credits.toLocaleString()} Venture Credits.
            </p>

            <div className="wallet-checkout-summary">
              <span>Pack price</span>
              <strong>{formatPrice(selectedPlan.price)}</strong>
              <span>Credits to add</span>
              <strong>{selectedPlan.credits.toLocaleString()} VC</strong>
            </div>

            <p className="wallet-demo-disclaimer">
              This is a frontend demo. No payment will be collected.
            </p>

            <div className="demo-modal-actions">
              <button className="demo-cancel" onClick={() => setSelectedPlan(null)}>
                Cancel
              </button>
              <button className="btn-primary" onClick={purchaseCredits}>
                Confirm demo purchase
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// 13. SUPER-ADMIN PANEL
export function SuperAdmin() {
  const users = [{ name: "Alex Morgan", email: "alex@example.com", role: "Admin", status: "Completed" }, { name: "Sarah Wilson", email: "sarah@example.com", role: "Member", status: "Completed" }, { name: "John Carter", email: "john@example.com", role: "Member", status: "Pending" }, { name: "Emma Davis", email: "emma@example.com", role: "Editor", status: "Completed" }];
  return <div className="other-module">
    <Header eyebrow="PLATFORM CONTROL CENTER" title="Super-Admin Panel" desc="Monitor platform activity, users and system health." action="Add user" />
    <div className="other-admin-alert"><ShieldCheck size={22} /><div><strong>All systems operational</strong><p>Platform services are running normally in this demo.</p></div><span>Healthy</span></div>
    <div className="other-metric-grid"><Metric icon={Users} label="Total users" value="2,840" change="+12%" /><Metric icon={Activity} label="Active sessions" value="384" change="+8%" /><Metric icon={Wallet} label="Platform revenue" value="₹4.8L" change="+16%" /><Metric icon={Zap} label="System uptime" value="99.9%" change="Stable" /></div>
    <div className="other-two-col"><Card title="Platform activity"><Chart /></Card><Card title="System health"><Progress label="API services" value={98} /><Progress label="Database" value={96} /><Progress label="Storage" value={78} /><Progress label="Security" value={99} /></Card></div>
    <Card title="User management" subtitle="Sample platform users"><div className="other-user-table">{users.map(u => <div className="other-user-row" key={u.email}><div className="other-avatar">{u.name[0]}</div><div><strong>{u.name}</strong><small>{u.email}</small></div><span>{u.role}</span><span className={`other-status ${u.status.toLowerCase()}`}>{u.status}</span><button><MoreHorizontal size={18} /></button></div>)}</div></Card>
  </div>;
}
