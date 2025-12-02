import { Expense } from "@prisma/client";
import { ExpenseRepository } from "../../repositories/expense.repository";

export class FetchExpenseService {
     private ExpenseRepository;

     constructor() {
          this.ExpenseRepository = new ExpenseRepository();
     };


     async index(userId: number): Promise<Expense[]> {
          const Expenses = await this.ExpenseRepository.list(userId);

          return Expenses;
     };

     async getById(id: number): Promise<Expense> {
          const Expenses = await this.ExpenseRepository.findById(id);

          if (!Expenses) {
               throw Error("O Gasto não foi encontrada");
          };

          return Expenses;
     };
}