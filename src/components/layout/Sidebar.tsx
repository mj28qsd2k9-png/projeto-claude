"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  HandCoins,
  CalendarCheck,
  BarChart3,
  Settings,
  TrendingUp,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clientes", label: "Clientes", icon: Users },
  { href: "/emprestimos", label: "Empréstimos", icon: HandCoins },
  { href: "/parcelas", label: "Parcelas", icon: CalendarCheck },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 flex flex-col" style={{ background: "#1c1c1e", zIndex: 50 }}>
      {/* Logo */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0071e3 0%, #40a9ff 100%)" }}>
            <TrendingUp size={18} color="white" />
          </div>
          <div>
            <p className="text-white font-semibold text-[15px] tracking-tight">FinCredit</p>
            <p className="text-[11px]" style={{ color: "#636366" }}>Gestão de Empréstimos</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        <p className="text-[10px] font-semibold uppercase tracking-widest px-3 mb-3" style={{ color: "#48484a" }}>
          Menu Principal
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`sidebar-item flex items-center gap-3 px-3 py-2.5 ${active ? "active" : ""}`}
              style={{ color: active ? "#409cff" : "#ebebf5cc", textDecoration: "none" }}
            >
              <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
              <span className="text-[14px] font-medium tracking-tight">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-6 border-t" style={{ borderColor: "#2c2c2e", paddingTop: "16px" }}>
        <Link
          href="/configuracoes"
          className="sidebar-item flex items-center gap-3 px-3 py-2.5"
          style={{ color: "#ebebf5cc", textDecoration: "none" }}
        >
          <Settings size={18} strokeWidth={1.8} />
          <span className="text-[14px] font-medium tracking-tight">Configurações</span>
        </Link>
        <div className="mt-3 flex items-center gap-3 px-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px] font-semibold" style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)" }}>
            A
          </div>
          <div>
            <p className="text-white text-[13px] font-medium">Admin</p>
            <p className="text-[11px]" style={{ color: "#636366" }}>admin@fincredit.com.br</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
