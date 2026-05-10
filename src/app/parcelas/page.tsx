"use client";

import { useState } from "react";
import { installments } from "@/lib/mock-data";
import { Search, Check, AlertCircle, Clock } from "lucide-react";
import type { InstallmentStatus } from "@/types";

const statusLabel: Record<InstallmentStatus, string> = {
  paid: "Pago",
  pending: "Pendente",
  overdue: "Em Atraso",
};

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("pt-BR");

export default function ParcelasPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | InstallmentStatus>("all");

  const filtered = installments.filter((i) => {
    const matchSearch =
      i.clientName.toLowerCase().includes(search.toLowerCase()) ||
      i.loanId.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || i.status === filter;
    return matchSearch && matchFilter;
  });

  const totalOverdue = installments
    .filter((i) => i.status === "overdue")
    .reduce((s, i) => s + i.value + (i.lateFeeValue ?? 0), 0);
  const totalPending = installments
    .filter((i) => i.status === "pending")
    .reduce((s, i) => s + i.value, 0);
  const totalPaid = installments
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.value, 0);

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
              placeholder="Buscar cliente ou contrato..."
              className="pl-9 pr-4 py-2.5 rounded-xl text-[14px] outline-none"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)", color: "#1d1d1f", width: "260px" }}
            />
          </div>
          <div className="flex gap-1.5">
            {(["all", "overdue", "pending", "paid"] as const).map((f) => (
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
                {f === "all" ? "Todas" : statusLabel[f as InstallmentStatus]}
              </button>
            ))}
          </div>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium text-white"
          style={{ background: "#30d158" }}
        >
          <Check size={16} />
          Registrar Pagamento
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,59,48,0.1)" }}>
            <AlertCircle size={20} color="#ff3b30" />
          </div>
          <div>
            <p className="text-[13px] text-[#6e6e73]">Total em Atraso</p>
            <p className="text-[20px] font-semibold text-[#c93028]">{fmt(totalOverdue)}</p>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,159,10,0.1)" }}>
            <Clock size={20} color="#ff9f0a" />
          </div>
          <div>
            <p className="text-[13px] text-[#6e6e73]">A Vencer</p>
            <p className="text-[20px] font-semibold text-[#b87200]">{fmt(totalPending)}</p>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,113,227,0.1)" }}>
            <Check size={20} color="#0071e3" />
          </div>
          <div>
            <p className="text-[13px] text-[#6e6e73]">Recebido (período)</p>
            <p className="text-[20px] font-semibold text-[#0071e3]">{fmt(totalPaid)}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <p className="text-[15px] font-semibold text-[#1d1d1f]">
            {filtered.length} parcela{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Contrato</th>
              <th>Parcela</th>
              <th>Vencimento</th>
              <th>Valor</th>
              <th>Multa/Juros</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inst) => (
              <tr key={inst.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0"
                      style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)" }}
                    >
                      {inst.clientName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <p className="font-medium text-[14px] text-[#1d1d1f]">{inst.clientName}</p>
                  </div>
                </td>
                <td className="text-[#3a3a3c] text-[13px]">{inst.loanId}</td>
                <td>
                  <span className="text-[13px] font-medium text-[#1d1d1f]">{inst.number}</span>
                  <span className="text-[12px] text-[#8e8e93]">/{inst.totalInstallments}</span>
                </td>
                <td>
                  <p className="text-[13px] text-[#3a3a3c]">{fmtDate(inst.dueDate)}</p>
                  {inst.lateFeeDays && (
                    <p className="text-[11px] text-[#c93028] font-medium">{inst.lateFeeDays} dias de atraso</p>
                  )}
                </td>
                <td className="font-medium text-[14px] text-[#1d1d1f]">{fmt(inst.value)}</td>
                <td>
                  {inst.lateFeeValue ? (
                    <span className="text-[13px] font-medium text-[#c93028]">+ {fmt(inst.lateFeeValue)}</span>
                  ) : (
                    <span className="text-[12px] text-[#c7c7cc]">—</span>
                  )}
                </td>
                <td className="font-semibold text-[14px] text-[#1d1d1f]">
                  {fmt(inst.value + (inst.lateFeeValue ?? 0))}
                </td>
                <td>
                  <span className={`status-badge status-${inst.status}`}>
                    {statusLabel[inst.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
