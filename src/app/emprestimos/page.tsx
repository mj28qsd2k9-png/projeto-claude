"use client";

import { useState } from "react";
import { loans } from "@/lib/mock-data";
import { Search, Plus, ChevronRight } from "lucide-react";
import type { LoanStatus } from "@/types";

const statusLabel: Record<LoanStatus, string> = {
  active: "Ativo",
  paid: "Quitado",
  overdue: "Em Atraso",
  pending: "Pendente",
};

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("pt-BR");

export default function EmprestimosPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | LoanStatus>("all");

  const filtered = loans.filter((l) => {
    const matchSearch =
      l.clientName.toLowerCase().includes(search.toLowerCase()) ||
      l.id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || l.status === filter;
    return matchSearch && matchFilter;
  });

  const totalValue = loans.reduce((s, l) => s + l.amount, 0);
  const totalReceivable = loans.filter(l => l.status !== "paid").reduce((s, l) => s + l.remainingBalance, 0);

  return (
    <div className="space-y-5">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#8e8e93" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar contrato ou cliente..."
              className="pl-9 pr-4 py-2.5 rounded-xl text-[14px] outline-none"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)", color: "#1d1d1f", width: "280px" }}
            />
          </div>
          <div className="flex gap-1.5">
            {(["all", "active", "overdue", "pending", "paid"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-4 py-2 rounded-xl text-[13px] font-medium transition-all"
                style={{
                  background: filter === f ? "#1d1d1f" : "white",
                  color: filter === f ? "white" : "#6e6e73",
                  border: filter === f ? "none" : "1px solid rgba(0,0,0,0.1)",
                }}
              >
                {f === "all" ? "Todos" : statusLabel[f as LoanStatus]}
              </button>
            ))}
          </div>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium text-white"
          style={{ background: "#0071e3" }}
        >
          <Plus size={16} />
          Novo Empréstimo
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total de Contratos", value: loans.length.toString(), sub: "todos os status" },
          { label: "Contratos Ativos", value: loans.filter(l => l.status === "active").length.toString(), sub: "em andamento" },
          { label: "Capital Emprestado", value: fmt(totalValue), sub: "valor total" },
          { label: "Saldo a Receber", value: fmt(totalReceivable), sub: "contratos abertos" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl px-5 py-4" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <p className="text-[12px] text-[#6e6e73] uppercase tracking-wide font-medium">{s.label}</p>
            <p className="text-[22px] font-semibold tracking-tight text-[#1d1d1f] mt-1">{s.value}</p>
            <p className="text-[12px] text-[#8e8e93] mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Cards list */}
      <div className="space-y-3">
        {filtered.map((loan) => {
          const progress = (loan.paidInstallments / loan.installments) * 100;
          return (
            <div
              key={loan.id}
              className="rounded-2xl p-5"
              style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", cursor: "pointer" }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[13px] font-semibold"
                    style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)" }}
                  >
                    {loan.clientName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-[15px] text-[#1d1d1f]">{loan.clientName}</p>
                    <p className="text-[12px] text-[#8e8e93]">Contrato #{loan.id} · {fmtDate(loan.startDate)} → {fmtDate(loan.endDate)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`status-badge status-${loan.status}`}>
                    {statusLabel[loan.status]}
                  </span>
                  <ChevronRight size={16} style={{ color: "#c7c7cc" }} />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-3">
                <div>
                  <p className="text-[11px] text-[#8e8e93] uppercase tracking-wide">Valor Emprestado</p>
                  <p className="text-[15px] font-semibold text-[#1d1d1f] mt-0.5">{fmt(loan.amount)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8e8e93] uppercase tracking-wide">Valor Total c/ Juros</p>
                  <p className="text-[15px] font-semibold text-[#1d1d1f] mt-0.5">{fmt(loan.totalAmount)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8e8e93] uppercase tracking-wide">Parcela Mensal</p>
                  <p className="text-[15px] font-semibold text-[#1d1d1f] mt-0.5">{fmt(loan.installmentValue)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8e8e93] uppercase tracking-wide">Saldo Restante</p>
                  <p
                    className="text-[15px] font-semibold mt-0.5"
                    style={{ color: loan.remainingBalance > 0 ? "#c93028" : "#1d9e4a" }}
                  >
                    {loan.status === "paid" ? "Quitado" : fmt(loan.remainingBalance)}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[12px] text-[#8e8e93] mb-1.5">
                  <span>{loan.paidInstallments} de {loan.installments} parcelas pagas</span>
                  <span>{progress.toFixed(0)}% concluído · Juros {loan.interestRate}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${progress}%`,
                      background: loan.status === "overdue"
                        ? "linear-gradient(90deg,#ff3b30,#ff6b5b)"
                        : loan.status === "paid"
                        ? "linear-gradient(90deg,#30d158,#66d98a)"
                        : "linear-gradient(90deg,#0071e3,#40a9ff)",
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
