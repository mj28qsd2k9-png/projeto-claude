"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cashFlowData } from "@/lib/mock-data";

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

export function CashFlowChart() {
  return (
    <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[17px] font-semibold tracking-tight text-[#1d1d1f]">Fluxo de Caixa</h2>
          <p className="text-[13px] text-[#6e6e73] mt-0.5">Últimos 9 meses</p>
        </div>
        <div className="flex gap-4 text-[12px]">
          <span className="flex items-center gap-1.5 text-[#6e6e73]">
            <span className="w-3 h-0.5 rounded-full inline-block" style={{ background: "#0071e3" }}></span>
            Recebido
          </span>
          <span className="flex items-center gap-1.5 text-[#6e6e73]">
            <span className="w-3 h-0.5 rounded-full inline-block" style={{ background: "#30d158" }}></span>
            Previsto
          </span>
          <span className="flex items-center gap-1.5 text-[#6e6e73]">
            <span className="w-3 h-0.5 rounded-full inline-block" style={{ background: "#ff9f0a" }}></span>
            Novos Emp.
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={cashFlowData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0071e3" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#0071e3" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#30d158" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#30d158" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="orangeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff9f0a" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#ff9f0a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8e8e93" }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12, fill: "#8e8e93" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", fontSize: 13 }}
            formatter={(value) => [fmt(Number(value))]}
          />
          <Area type="monotone" dataKey="received" name="Recebido" stroke="#0071e3" strokeWidth={2.5} fill="url(#blueGrad)" dot={false} />
          <Area type="monotone" dataKey="expected" name="Previsto" stroke="#30d158" strokeWidth={2} fill="url(#greenGrad)" dot={false} strokeDasharray="5 3" />
          <Area type="monotone" dataKey="newLoans" name="Novos Emp." stroke="#ff9f0a" strokeWidth={2} fill="url(#orangeGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
