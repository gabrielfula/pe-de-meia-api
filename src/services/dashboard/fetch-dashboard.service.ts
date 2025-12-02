import { mockCategories } from "../../helpers/category";
import { ExpenseRepository } from "../../repositories/expense.repository";
import { IncomeRepository } from "../../repositories/income.repository";

export class FetchDashboardService {
    private incomeRepository;
    private expensesRepository;

    constructor() {
        this.incomeRepository   = new IncomeRepository();
        this.expensesRepository = new ExpenseRepository();
    }

    async index(userId: number) {
        const incomes = await this.incomeRepository.list(userId);
        const expenses = await this.expensesRepository.list(userId);

        // Soma total das rendas
        const totalIncome = incomes.reduce(
            (acc: number, item: any) => acc + Number(item.value),
            0
        );

        // Soma total dos gastos
        const totalExpenses = expenses.reduce(
            (acc: number, item: any) => acc + Number(item.value),
            0
        );

        // Saldo restante = renda - gastos
        const remainingBalance = totalIncome - totalExpenses;

        const expensesByCategory = expenses.reduce((acc: any, item: any) => {
            const categoryName =
                mockCategories[Number(item.categoryId)] || "Outros";

            acc[categoryName] = (acc[categoryName] || 0) + Number(item.value);
            return acc;
        }, {});

        // últimos 5 meses (gerado apenas para mostrar gráfico)
        const months = ["Ago", "Set", "Out", "Nov", "Dez"];

        const expensesLast5Months = months.map((month) => {
            const filtered = expenses.filter((e: any) =>
                e.created_at
                    .toLocaleString("pt-BR", { month: "short" })
                    .toLowerCase()
                    .includes(month.toLowerCase())
            );

            const total = filtered.reduce(
                (acc: number, v: any) => acc + Number(v.value),
                0
            );

            return { month, value: total };
        });

        return {
            totalIncome,
            totalExpenses,
            remainingBalance,
            expensesByCategory,
            expensesLast5Months
        };
    }
}
