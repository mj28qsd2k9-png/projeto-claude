"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Ativos", value: 4, color: "#0071e3" },
  { name: "Em atraso", value: 2, color: "#ff3b30" },
  { name: "Quitados", value: 1, color: "#30d158" },
  { name: "Pendentes", value: 1, color: "#ff9f0a" },
];

export function LoanStatusChart() {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      <h2 className="text-[17px] font-semibold tracking-tight text-[#1d1d1f] mb-1">Status dos Empréstimos</h2>
      <p className="text-[13px] text-[#6e6e73] mb-4">{total} contratos no total</p>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={72}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", fontSize: 13 }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }}></span>
                <span className="text-[13px] text-[#3a3a3c]">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-[#1d1d1f]">{item.value}</span>
                <span className="text-[11px] text-[#8e8e93]">{((item.value / total) * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
