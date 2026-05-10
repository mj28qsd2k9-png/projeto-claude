export type LoanStatus = "active" | "paid" | "overdue" | "pending";
export type InstallmentStatus = "paid" | "pending" | "overdue";
export type ClientStatus = "active" | "inactive" | "blocked";

export interface Client {
  id: string;
  name: string;
  cpf: string;
  phone: string;
  email: string;
  address: string;
  status: ClientStatus;
  createdAt: string;
  totalLoans: number;
  totalDebt: number;
}

export interface Loan {
  id: string;
  clientId: string;
  clientName: string;
  amount: number;
  totalAmount: number;
  installments: number;
  installmentValue: number;
  interestRate: number;
  status: LoanStatus;
  startDate: string;
  endDate: string;
  paidInstallments: number;
  remainingBalance: number;
}

export interface Installment {
  id: string;
  loanId: string;
  clientId: string;
  clientName: string;
  number: number;
  totalInstallments: number;
  value: number;
  dueDate: string;
  paidDate?: string;
  status: InstallmentStatus;
  lateFeeDays?: number;
  lateFeeValue?: number;
}

export interface FinancialSummary {
  totalActiveLoans: number;
  totalAmountLent: number;
  totalReceivable: number;
  totalOverdue: number;
  collectedThisMonth: number;
  newLoansThisMonth: number;
  defaultRate: number;
  activeClients: number;
}

export interface CashFlowItem {
  month: string;
  received: number;
  expected: number;
  newLoans: number;
}
