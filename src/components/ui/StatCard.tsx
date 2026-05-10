import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changePositive?: boolean;
  icon: LucideIcon;
  color: string;
  gradient: string;
}

export function StatCard({ title, value, change, changePositive, icon: Icon, color, gradient }: StatCardProps) {
  return (
    <div
      className="card-hover rounded-2xl p-5"
      style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: gradient }}
        >
          <Icon size={20} color="white" strokeWidth={2} />
        </div>
        {change && (
          <span
            className="text-[12px] font-medium px-2 py-0.5 rounded-lg"
            style={{
              background: changePositive ? "rgba(48,209,88,0.12)" : "rgba(255,59,48,0.1)",
              color: changePositive ? "#1d9e4a" : "#c93028",
            }}
          >
            {change}
          </span>
        )}
      </div>
      <p className="text-[13px] font-medium" style={{ color: "#6e6e73" }}>{title}</p>
      <p className="text-[26px] font-semibold tracking-tight mt-0.5" style={{ color: "#1d1d1f" }}>{value}</p>
    </div>
  );
}
