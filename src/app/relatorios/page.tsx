"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { cashFlowData, loans, installments, clients } from "@/lib/mock-data";
import { TrendingUp, TrendingDown, Download, FileText } from "lucide-react";

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

const monthlyDefault = [
  { month: "Ago", rate: 12 },
  { month: "Set", rate: 14 },
  { month: "Out", rate: 16 },
  { month: "Nov", rate: 19 },
  { month: "Dez", rate: 22 },
  { month: "Jan", rate: 20 },
  { month: "Fev", rate: 21 },
  { month: "Mar", rate: 18 },
  { month: "Abr", rate: 18.5 },
];

const performanceMetrics = [
  { label: "Taxa de Inadimplência", value: "18,5%", trend: "down", good: true, prev: "22%" },
  { label: "Taxa de Retorno (ROI)", value: "24,3%", trend: "up", good: true, prev: "21,8%" },
  { label: "Ticket Médio", value: fmt(3837.5), trend: "up", good: true, prev: fmt(3200) },
  { label: "Prazo Médio (meses)", value: "13", trend: "down", good: false, prev: "15" },
];

export default function RelatoriosPage() {
  const totalCapital = loans.reduce((s, l) => s + l.amount, 0);
  const totalRevenue = loans.reduce((s, l) => s + (l.totalAmount - l.amount), 0);
  const collectedInstallments = installments.filter((i) => i.status === "paid");
  const totalCollected = collectedInstallments.reduce((s, i) => s + i.value, 0);

  return (
    <div className="space-y-6">
      {/* Header actions */}
      <div className="flex justify-end gap-3">
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)", color: "#1d1d1f", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
        >
          <FileText size={15} />
          Gerar Relatório PDF
        </button>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium text-white"
          style={{ background: "#0071e3" }}
        >
          <Download size={15} />
          Exportar Excel
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {performanceMetrics.map((m) => (
          <div key={m.label} className="rounded-2xl p-5" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <p className="text-[12px] text-[#6e6e73] font-medium uppercase tracking-wide mb-2">{m.label}</p>
            <p className="text-[26px] font-semibold tracking-tight text-[#1d1d1f]">{m.value}</p>
            <div className="flex items-center gap-1.5 mt-1">
              {m.trend === "up" ? (
                <TrendingUp size={13} color={m.good ? "#30d158" : "#ff3b30"} />
              ) : (
                <TrendingDown size={13} color={m.good ? "#30d158" : "#ff3b30"} />
              )}
              <span className="text-[12px]" style={{ color: m.good ? "#1d9e4a" : "#c93028" }}>
                vs {m.prev} anterior
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Financial summary */}
      <div className="grid grid-cols-3 gap-4">
        <div
          className="rounded-2xl p-6"
          style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)", boxShadow: "0 4px 16px rgba(0,113,227,0.3)" }}
        >
          <p className="text-white text-opacity-75 text-[13px] font-medium mb-2" style={{ opacity: 0.8 }}>Capital Total Emprestado</p>
          <p className="text-white text-[32px] font-semibold tracking-tight">{fmt(totalCapital)}</p>
          <p className="text-white text-[13px] mt-1" style={{ opacity: 0.7 }}>{loans.length} contratos no período</p>
        </div>
        <div
          className="rounded-2xl p-6"
          style={{ background: "linear-gradient(135deg,#30d158,#25a244)", boxShadow: "0 4px 16px rgba(48,209,88,0.25)" }}
        >
          <p className="text-white text-[13px] font-medium mb-2" style={{ opacity: 0.85 }}>Receita com Juros</p>
          <p className="text-white text-[32px] font-semibold tracking-tight">{fmt(totalRevenue)}</p>
          <p className="text-white text-[13px] mt-1" style={{ opacity: 0.7 }}>Rendimento médio 23,5%</p>
        </div>
        <div
          className="rounded-2xl p-6"
          style={{ background: "linear-gradient(135deg,#ff9f0a,#ff6b00)", boxShadow: "0 4px 16px rgba(255,159,10,0.25)" }}
        >
          <p className="text-white text-[13px] font-medium mb-2" style={{ opacity: 0.85 }}>Total Recebido</p>
          <p className="text-white text-[32px] font-semibold tracking-tight">{fmt(totalCollected)}</p>
          <p className="text-white text-[13px] mt-1" style={{ opacity: 0.7 }}>{collectedInstallments.length} parcelas quitadas</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Bar chart - cash flow */}
        <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h2 className="text-[17px] font-semibold tracking-tight text-[#1d1d1f] mb-1">Recebimentos vs Previsão</h2>
          <p className="text-[13px] text-[#6e6e73] mb-5">Últimos 9 meses</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={cashFlowData} barGap={4} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8e8e93" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12, fill: "#8e8e93" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", fontSize: 13 }}
                formatter={(v) => [fmt(Number(v))]}
              />
              <Bar dataKey="received" name="Recebido" fill="#0071e3" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expected" name="Previsto" fill="rgba(0,113,227,0.2)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line chart - default rate */}
        <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h2 className="text-[17px] font-semibold tracking-tight text-[#1d1d1f] mb-1">Taxa de Inadimplência</h2>
          <p className="text-[13px] text-[#6e6e73] mb-5">Evolução mensal (%)</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyDefault}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8e8e93" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12, fill: "#8e8e93" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", fontSize: 13 }}
                formatter={(v) => [`${v}%`, "Inadimplência"]}
              />
              <Line type="monotone" dataKey="rate" stroke="#ff3b30" strokeWidth={2.5} dot={{ fill: "#ff3b30", r: 4, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Client stats */}
      <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <h2 className="text-[17px] font-semibold tracking-tight text-[#1d1d1f] mb-5">Ranking de Clientes por Saldo Devedor</h2>
        <div className="space-y-4">
          {clients
            .filter((c) => c.totalDebt > 0)
            .sort((a, b) => b.totalDebt - a.totalDebt)
            .map((client, i) => {
              const maxDebt = Math.max(...clients.map((c) => c.totalDebt));
              const pct = (client.totalDebt / maxDebt) * 100;
              return (
                <div key={client.id} className="flex items-center gap-4">
                  <span className="w-6 text-[13px] text-[#8e8e93] font-medium text-right flex-shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex items-center gap-3 w-48 flex-shrink-0">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0"
                      style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)" }}
                    >
                      {client.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <p className="text-[13px] font-medium text-[#1d1d1f] truncate">{client.name.split(" ")[0]} {client.name.split(" ")[1]}</p>
                  </div>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: pct > 60 ? "linear-gradient(90deg,#ff3b30,#ff6b5b)" : "linear-gradient(90deg,#0071e3,#40a9ff)",
                      }}
                    />
                  </div>
                  <span className="w-24 text-[14px] font-semibold text-right flex-shrink-0" style={{ color: "#c93028" }}>
                    {fmt(client.totalDebt)}
                  </span>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
