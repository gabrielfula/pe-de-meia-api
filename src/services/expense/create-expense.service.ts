import { Expense } from "@prisma/client";
import { ExpenseRepository } from "../../repositories/expense.repository";

export class CreateExpenseService {
     private ExpenseRepository;

     constructor() {
          this.ExpenseRepository = new ExpenseRepository();
     };


     async index(data: any): Promise<Expense> {
          const expense = await this.ExpenseRepository.create(data);

          return expense;
     };
}