import type { Client, Loan, Installment, FinancialSummary, CashFlowItem } from "@/types";

export const clients: Client[] = [
  { id: "1", name: "Carlos Eduardo Silva", cpf: "123.456.789-00", phone: "(11) 99876-5432", email: "carlos@email.com", address: "Rua das Flores, 123 - São Paulo/SP", status: "active", createdAt: "2024-01-15", totalLoans: 3, totalDebt: 4500 },
  { id: "2", name: "Maria Fernanda Costa", cpf: "987.654.321-00", phone: "(11) 98765-4321", email: "maria@email.com", address: "Av. Paulista, 456 - São Paulo/SP", status: "active", createdAt: "2024-02-20", totalLoans: 1, totalDebt: 1200 },
  { id: "3", name: "João Pedro Oliveira", cpf: "456.789.123-00", phone: "(21) 97654-3210", email: "joao@email.com", address: "Rua das Acácias, 789 - Rio de Janeiro/RJ", status: "active", createdAt: "2024-03-10", totalLoans: 2, totalDebt: 8200 },
  { id: "4", name: "Ana Paula Santos", cpf: "321.654.987-00", phone: "(31) 96543-2109", email: "ana@email.com", address: "Av. Afonso Pena, 1011 - Belo Horizonte/MG", status: "inactive", createdAt: "2023-11-05", totalLoans: 4, totalDebt: 0 },
  { id: "5", name: "Roberto Mendes", cpf: "654.987.321-00", phone: "(41) 95432-1098", email: "roberto@email.com", address: "Rua XV de Novembro, 321 - Curitiba/PR", status: "active", createdAt: "2024-04-01", totalLoans: 1, totalDebt: 3600 },
  { id: "6", name: "Luciana Ferreira", cpf: "789.123.456-00", phone: "(51) 94321-0987", email: "luciana@email.com", address: "Av. Borges de Medeiros, 654 - Porto Alegre/RS", status: "blocked", createdAt: "2023-09-12", totalLoans: 2, totalDebt: 2100 },
  { id: "7", name: "Marcos Vinícius Lima", cpf: "147.258.369-00", phone: "(62) 93210-9876", email: "marcos@email.com", address: "Av. Goiás, 987 - Goiânia/GO", status: "active", createdAt: "2024-05-15", totalLoans: 1, totalDebt: 5400 },
  { id: "8", name: "Patrícia Ramos", cpf: "258.369.147-00", phone: "(85) 92109-8765", email: "patricia@email.com", address: "Av. Beira Mar, 1122 - Fortaleza/CE", status: "active", createdAt: "2024-06-08", totalLoans: 2, totalDebt: 950 },
];

export const loans: Loan[] = [
  { id: "L001", clientId: "1", clientName: "Carlos Eduardo Silva", amount: 5000, totalAmount: 6000, installments: 12, installmentValue: 500, interestRate: 20, status: "active", startDate: "2024-08-01", endDate: "2025-07-31", paidInstallments: 8, remainingBalance: 2000 },
  { id: "L002", clientId: "2", clientName: "Maria Fernanda Costa", amount: 1500, totalAmount: 1800, installments: 6, installmentValue: 300, interestRate: 20, status: "active", startDate: "2024-10-01", endDate: "2025-03-31", paidInstallments: 4, remainingBalance: 600 },
  { id: "L003", clientId: "3", clientName: "João Pedro Oliveira", amount: 10000, totalAmount: 13000, installments: 24, installmentValue: 541.67, interestRate: 30, status: "overdue", startDate: "2024-01-01", endDate: "2025-12-31", paidInstallments: 10, remainingBalance: 7583.38 },
  { id: "L004", clientId: "4", clientName: "Ana Paula Santos", amount: 3000, totalAmount: 3600, installments: 12, installmentValue: 300, interestRate: 20, status: "paid", startDate: "2023-01-01", endDate: "2023-12-31", paidInstallments: 12, remainingBalance: 0 },
  { id: "L005", clientId: "5", clientName: "Roberto Mendes", amount: 4500, totalAmount: 5400, installments: 12, installmentValue: 450, interestRate: 20, status: "active", startDate: "2024-09-01", endDate: "2025-08-31", paidInstallments: 5, remainingBalance: 3150 },
  { id: "L006", clientId: "6", clientName: "Luciana Ferreira", amount: 2500, totalAmount: 3250, installments: 10, installmentValue: 325, interestRate: 30, status: "overdue", startDate: "2024-03-01", endDate: "2024-12-31", paidInstallments: 7, remainingBalance: 975 },
  { id: "L007", clientId: "7", clientName: "Marcos Vinícius Lima", amount: 6000, totalAmount: 7800, installments: 18, installmentValue: 433.33, interestRate: 30, status: "active", startDate: "2024-11-01", endDate: "2026-04-30", paidInstallments: 2, remainingBalance: 6933.38 },
  { id: "L008", clientId: "8", clientName: "Patrícia Ramos", amount: 1200, totalAmount: 1440, installments: 6, installmentValue: 240, interestRate: 20, status: "active", startDate: "2025-01-01", endDate: "2025-06-30", paidInstallments: 4, remainingBalance: 480 },
];

export const installments: Installment[] = [
  { id: "I001", loanId: "L001", clientId: "1", clientName: "Carlos Eduardo Silva", number: 9, totalInstallments: 12, value: 500, dueDate: "2025-04-01", status: "pending" },
  { id: "I002", loanId: "L001", clientId: "1", clientName: "Carlos Eduardo Silva", number: 10, totalInstallments: 12, value: 500, dueDate: "2025-05-01", status: "pending" },
  { id: "I003", loanId: "L002", clientId: "2", clientName: "Maria Fernanda Costa", number: 5, totalInstallments: 6, value: 300, dueDate: "2025-02-01", status: "overdue", lateFeeDays: 98, lateFeeValue: 30 },
  { id: "I004", loanId: "L003", clientId: "3", clientName: "João Pedro Oliveira", number: 11, totalInstallments: 24, value: 541.67, dueDate: "2024-11-01", status: "overdue", lateFeeDays: 160, lateFeeValue: 85 },
  { id: "I005", loanId: "L003", clientId: "3", clientName: "João Pedro Oliveira", number: 12, totalInstallments: 24, value: 541.67, dueDate: "2024-12-01", status: "overdue", lateFeeDays: 130, lateFeeValue: 70 },
  { id: "I006", loanId: "L005", clientId: "5", clientName: "Roberto Mendes", number: 6, totalInstallments: 12, value: 450, dueDate: "2025-03-01", status: "paid", paidDate: "2025-03-01" },
  { id: "I007", loanId: "L005", clientId: "5", clientName: "Roberto Mendes", number: 7, totalInstallments: 12, value: 450, dueDate: "2025-04-01", status: "pending" },
  { id: "I008", loanId: "L006", clientId: "6", clientName: "Luciana Ferreira", number: 8, totalInstallments: 10, value: 325, dueDate: "2024-10-01", status: "overdue", lateFeeDays: 221, lateFeeValue: 120 },
  { id: "I009", loanId: "L007", clientId: "7", clientName: "Marcos Vinícius Lima", number: 3, totalInstallments: 18, value: 433.33, dueDate: "2025-02-01", status: "overdue", lateFeeDays: 98, lateFeeValue: 55 },
  { id: "I010", loanId: "L008", clientId: "8", clientName: "Patrícia Ramos", number: 5, totalInstallments: 6, value: 240, dueDate: "2025-05-01", status: "pending" },
];

export const financialSummary: FinancialSummary = {
  totalActiveLoans: 6,
  totalAmountLent: 30700,
  totalReceivable: 21741.76,
  totalOverdue: 9633.38,
  collectedThisMonth: 1240,
  newLoansThisMonth: 2,
  defaultRate: 18.5,
  activeClients: 6,
};

export const cashFlowData: CashFlowItem[] = [
  { month: "Ago", received: 4200, expected: 4800, newLoans: 5000 },
  { month: "Set", received: 3800, expected: 4200, newLoans: 4500 },
  { month: "Out", received: 4600, expected: 5100, newLoans: 10000 },
  { month: "Nov", received: 3200, expected: 4800, newLoans: 6000 },
  { month: "Dez", received: 2900, expected: 4400, newLoans: 0 },
  { month: "Jan", received: 3600, expected: 4200, newLoans: 1200 },
  { month: "Fev", received: 2800, expected: 3900, newLoans: 0 },
  { month: "Mar", received: 4100, expected: 4300, newLoans: 0 },
  { month: "Abr", received: 1240, expected: 4600, newLoans: 0 },
];
