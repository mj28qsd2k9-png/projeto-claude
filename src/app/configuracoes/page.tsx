"use client";

import { Bell, Shield, Building, CreditCard, Users, ChevronRight } from "lucide-react";

const sections = [
  {
    title: "Empresa",
    icon: Building,
    color: "#0071e3",
    items: ["Nome da empresa", "CNPJ", "Endereço", "Logo e identidade visual"],
  },
  {
    title: "Financeiro",
    icon: CreditCard,
    color: "#30d158",
    items: ["Taxa de juros padrão", "Multa por atraso", "Juros de mora", "Limite máximo de empréstimo"],
  },
  {
    title: "Notificações",
    icon: Bell,
    color: "#ff9f0a",
    items: ["Alertas de vencimento", "Lembretes de cobrança", "Relatórios automáticos", "Notificações por WhatsApp/SMS"],
  },
  {
    title: "Usuários e Permissões",
    icon: Users,
    color: "#bf5af2",
    items: ["Gerenciar usuários", "Níveis de acesso", "Log de atividades", "Autenticação em dois fatores"],
  },
  {
    title: "Segurança",
    icon: Shield,
    color: "#ff3b30",
    items: ["Alterar senha", "Sessões ativas", "Backup dos dados", "Exportar dados"],
  },
];

export default function ConfiguracoesPage() {
  return (
    <div className="max-w-3xl space-y-4">
      <div className="rounded-2xl p-6 flex items-center gap-4" style={{ background: "linear-gradient(135deg,#1c1c1e,#2c2c2e)", boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-[22px] font-bold"
          style={{ background: "linear-gradient(135deg,#0071e3,#5e5ce6)" }}
        >
          FC
        </div>
        <div>
          <p className="text-white text-[20px] font-semibold tracking-tight">FinCredit Empréstimos</p>
          <p className="text-[14px] mt-0.5" style={{ color: "#8e8e93" }}>Plano Professional · admin@fincredit.com.br</p>
        </div>
        <button
          className="ml-auto px-4 py-2 rounded-xl text-[13px] font-medium text-white"
          style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          Editar Perfil
        </button>
      </div>

      {sections.map((section) => {
        const Icon = section.icon;
        return (
          <div
            key={section.title}
            className="rounded-2xl overflow-hidden"
            style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${section.color}18` }}
              >
                <Icon size={16} color={section.color} />
              </div>
              <h3 className="text-[15px] font-semibold text-[#1d1d1f]">{section.title}</h3>
            </div>
            {section.items.map((item, i) => (
              <button
                key={item}
                className="w-full flex items-center justify-between px-6 py-3.5 text-left transition-colors hover:bg-[rgba(0,0,0,0.02)]"
                style={{ borderBottom: i < section.items.length - 1 ? "1px solid rgba(0,0,0,0.04)" : "none" }}
              >
                <span className="text-[14px] text-[#1d1d1f]">{item}</span>
                <ChevronRight size={16} style={{ color: "#c7c7cc" }} />
              </button>
            ))}
          </div>
        );
      })}

      <p className="text-center text-[12px] text-[#8e8e93] py-2">
        FinCredit v1.0.0 · Todos os direitos reservados
      </p>
    </div>
  );
}
