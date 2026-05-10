import { installments } from "@/lib/mock-data";

const statusLabel: Record<string, string> = {
  paid: "Pago",
  pending: "Pendente",
  overdue: "Em Atraso",
};

const fmt = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("pt-BR");

export function RecentInstallments() {
  const recent = installments.slice(0, 6);

  return (
    <div className="rounded-2xl" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      <div className="px-6 py-5 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <h2 className="text-[17px] font-semibold tracking-tight text-[#1d1d1f]">Parcelas Recentes</h2>
        <p className="text-[13px] text-[#6e6e73] mt-0.5">Cobranças pendentes e em atraso</p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Parcela</th>
            <th>Vencimento</th>
            <th>Valor</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {recent.map((inst) => (
            <tr key={inst.id}>
              <td>
                <p className="font-medium text-[#1d1d1f]">{inst.clientName}</p>
                <p className="text-[12px] text-[#8e8e93]">Contrato {inst.loanId}</p>
              </td>
              <td className="text-[#3a3a3c]">{inst.number}/{inst.totalInstallments}</td>
              <td className="text-[#3a3a3c]">{fmtDate(inst.dueDate)}</td>
              <td className="font-semibold text-[#1d1d1f]">{fmt(inst.value)}</td>
              <td>
                <span className={`status-badge status-${inst.status}`}>
                  <span className="w-1.5 h-1.5 rounded-full inline-block" style={{
                    background: inst.status === "paid" ? "#0071e3" : inst.status === "overdue" ? "#ff3b30" : "#ff9f0a"
                  }}></span>
                  {statusLabel[inst.status]}
                  {inst.lateFeeDays && <span className="text-[10px] opacity-70"> +{inst.lateFeeDays}d</span>}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
