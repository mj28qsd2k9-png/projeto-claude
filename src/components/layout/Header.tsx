"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Visão geral das suas finanças" },
  "/clientes": { title: "Clientes", subtitle: "Gerencie sua base de clientes" },
  "/emprestimos": { title: "Empréstimos", subtitle: "Controle todos os contratos" },
  "/parcelas": { title: "Parcelas", subtitle: "Acompanhe cobranças e recebimentos" },
  "/relatorios": { title: "Relatórios", subtitle: "Análises e demonstrativos financeiros" },
  "/configuracoes": { title: "Configurações", subtitle: "Personalize sua conta" },
};

export function Header() {
  const pathname = usePathname();
  const page = pageTitles[pathname] ?? { title: "FinCredit", subtitle: "" };

  const now = new Date();
  const dateStr = now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <header
      className="glass sticky top-0 z-40 flex items-center justify-between px-8 py-4"
      style={{ borderBottom: "1px solid rgba(0,0,0,0.07)", borderTop: "none", borderLeft: "none", borderRight: "none" }}
    >
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight text-[#1d1d1f]">{page.title}</h1>
        <p className="text-[13px] text-[#6e6e73] mt-0.5">{page.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        <p className="text-[13px] text-[#6e6e73] hidden md:block capitalize">{dateStr}</p>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8e8e93]" />
          <input
            type="text"
            placeholder="Buscar..."
            className="pl-8 pr-4 py-2 rounded-xl text-[13px] outline-none"
            style={{ background: "rgba(142,142,147,0.12)", color: "#1d1d1f", width: "200px", border: "none" }}
          />
        </div>
        <button className="relative w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(142,142,147,0.12)" }}>
          <Bell size={17} style={{ color: "#1d1d1f" }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#ff3b30" }}></span>
        </button>
      </div>
    </header>
  );
}
