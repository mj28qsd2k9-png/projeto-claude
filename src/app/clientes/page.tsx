"use client";

import { useState } from "react";
import { clients } from "@/lib/mock-data";
import { Search, Plus, Phone, Mail, MapPin } from "lucide-react";
import type { ClientStatus } from "@/types";

const statusLabel: Record<ClientStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  blocked: "Bloqueado",
};

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

export default function ClientesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | ClientStatus>("all");

  const filtered = clients.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.cpf.includes(search) ||
      c.phone.includes(search);
    const matchFilter = filter === "all" || c.status === filter;
    return matchSearch && matchFilter;
  });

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
              placeholder="Buscar cliente..."
              className="pl-9 pr-4 py-2.5 rounded-xl text-[14px] outline-none"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)", color: "#1d1d1f", width: "260px" }}
            />
          </div>
          <div className="flex gap-1.5">
            {(["all", "active", "inactive", "blocked"] as const).map((f) => (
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
                {f === "all" ? "Todos" : statusLabel[f as ClientStatus]}
              </button>
            ))}
          </div>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium text-white"
          style={{ background: "#0071e3" }}
        >
          <Plus size={16} />
          Novo Cliente
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total de Clientes", value: clients.length, color: "#0071e3" },
          { label: "Clientes Ativos", value: clients.filter((c) => c.status === "active").length, color: "#30d158" },
          { label: "Inadimplentes", value: clients.filter((c) => c.status === "blocked").length, color: "#ff3b30" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl px-6 py-4" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <p className="text-[13px] text-[#6e6e73]">{s.label}</p>
            <p className="text-[30px] font-semibold tracking-tight mt-0.5" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <p className="text-[15px] font-semibold text-[#1d1d1f]">
            {filtered.length} cliente{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>Contato</th>
              <th>Empréstimos</th>
              <th>Saldo Devedor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((client) => (
              <tr key={client.id} style={{ cursor: "pointer" }}>
                <td>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0"
                      style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)" }}
                    >
                      {client.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <div>
                      <p className="font-medium text-[#1d1d1f]">{client.name}</p>
                      <p className="text-[12px] text-[#8e8e93] flex items-center gap-1">
                        <MapPin size={10} />
                        {client.address.split(" - ")[1] ?? client.address}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="text-[#3a3a3c]">{client.cpf}</td>
                <td>
                  <p className="text-[13px] text-[#3a3a3c] flex items-center gap-1.5">
                    <Phone size={12} style={{ color: "#8e8e93" }} />
                    {client.phone}
                  </p>
                  <p className="text-[12px] text-[#8e8e93] flex items-center gap-1.5 mt-0.5">
                    <Mail size={12} />
                    {client.email}
                  </p>
                </td>
                <td>
                  <span className="text-[14px] font-semibold text-[#1d1d1f]">{client.totalLoans}</span>
                  <span className="text-[12px] text-[#8e8e93] ml-1">contratos</span>
                </td>
                <td>
                  <span
                    className="text-[14px] font-semibold"
                    style={{ color: client.totalDebt > 0 ? "#c93028" : "#1d9e4a" }}
                  >
                    {client.totalDebt > 0 ? fmt(client.totalDebt) : "Quitado"}
                  </span>
                </td>
                <td>
                  <span className={`status-badge status-${client.status}`}>
                    {statusLabel[client.status]}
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
