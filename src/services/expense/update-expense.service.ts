import { Expense } from "@prisma/client";
import { FetchExpenseService } from "./fetch-expense.service";
import { ExpenseRepository } from "../../repositories/expense.repository";

export class UpdateExpenseService {
     private ExpenseRepository;
     private fetchExpenseService;

     constructor() {
          this.ExpenseRepository = new ExpenseRepository();
          this.fetchExpenseService = new FetchExpenseService();
     };


     async update(Expense: Expense, data: any): Promise<Expense | null> {
          const Expenses = await this.ExpenseRepository.update(Expense, data);

          return Expenses;
     };

     async edit(id: number, data: any): Promise<Expense | null> {

          const Expense = await this.fetchExpenseService.getById(id);

          const ExpenseUpdated = await this.ExpenseRepository.update(Expense, data);

          return ExpenseUpdated;
     };
}