import { Wallet, TrendingUp, AlertTriangle, Users, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { CashFlowChart } from "@/components/dashboard/CashFlowChart";
import { LoanStatusChart } from "@/components/dashboard/LoanStatusChart";
import { RecentInstallments } from "@/components/dashboard/RecentInstallments";
import { financialSummary, loans } from "@/lib/mock-data";

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

export default function DashboardPage() {
  const alertLoans = loans.filter((l) => l.status === "overdue");

  return (
    <div className="space-y-6">
      {alertLoans.length > 0 && (
        <div
          className="flex items-center gap-3 px-5 py-3.5 rounded-2xl"
          style={{ background: "rgba(255,59,48,0.08)", border: "1px solid rgba(255,59,48,0.15)" }}
        >
          <AlertTriangle size={18} color="#ff3b30" />
          <p className="text-[14px] text-[#c93028] font-medium">
            {alertLoans.length} empréstimos em atraso — Total em aberto:{" "}
            <strong>{fmt(financialSummary.totalOverdue)}</strong>
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Emprestado"
          value={fmt(financialSummary.totalAmountLent)}
          change="+12% este mês"
          changePositive
          icon={Wallet}
          color="#0071e3"
          gradient="linear-gradient(135deg,#0071e3,#40a9ff)"
        />
        <StatCard
          title="A Receber"
          value={fmt(financialSummary.totalReceivable)}
          change={`${financialSummary.totalActiveLoans} contratos`}
          changePositive
          icon={TrendingUp}
          color="#30d158"
          gradient="linear-gradient(135deg,#30d158,#66d98a)"
        />
        <StatCard
          title="Em Atraso"
          value={fmt(financialSummary.totalOverdue)}
          change={`${financialSummary.defaultRate}% inadimplência`}
          changePositive={false}
          icon={AlertTriangle}
          color="#ff3b30"
          gradient="linear-gradient(135deg,#ff3b30,#ff6b5b)"
        />
        <StatCard
          title="Clientes Ativos"
          value={String(financialSummary.activeClients)}
          change="Base de clientes"
          changePositive
          icon={Users}
          color="#bf5af2"
          gradient="linear-gradient(135deg,#bf5af2,#d97ef7)"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div
          className="rounded-2xl px-6 py-4 flex items-center gap-4"
          style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,113,227,0.1)" }}>
            <ArrowDownLeft size={20} color="#0071e3" />
          </div>
          <div>
            <p className="text-[13px] text-[#6e6e73]">Recebido este mês</p>
            <p className="text-[22px] font-semibold tracking-tight text-[#1d1d1f]">{fmt(financialSummary.collectedThisMonth)}</p>
          </div>
        </div>
        <div
          className="rounded-2xl px-6 py-4 flex items-center gap-4"
          style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(191,90,242,0.1)" }}>
            <ArrowUpRight size={20} color="#bf5af2" />
          </div>
          <div>
            <p className="text-[13px] text-[#6e6e73]">Novos contratos este mês</p>
            <p className="text-[22px] font-semibold tracking-tight text-[#1d1d1f]">{financialSummary.newLoansThisMonth}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <CashFlowChart />
        </div>
        <div>
          <LoanStatusChart />
        </div>
      </div>

      <RecentInstallments />
    </div>
  );
}
