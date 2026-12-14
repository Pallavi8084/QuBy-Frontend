
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  note,
  icon: Icon,
  tone = "green"
}) {
  const isNegative = change?.startsWith("-");

  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-title">{title}</span>

        <div className={`stat-card-icon ${tone}`}>
          {Icon && <Icon size={19} strokeWidth={1.8} />}
        </div>
      </div>

      <div className="stat-card-value">{value}</div>

      <div className="stat-card-bottom">
        <span className={`stat-change ${isNegative ? "negative" : "positive"}`}>
          {isNegative ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
          {change}
        </span>

        <span className="stat-card-description">
          {note || "Compared to last month"}
        </span>
      </div>
    </div>
  );
}
