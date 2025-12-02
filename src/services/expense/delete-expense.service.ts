import { Expense } from "@prisma/client";
import { FetchExpenseService } from "./fetch-expense.service";
import { UpdateExpenseService } from "./update-expense.service";

export class DeleteExpenseService {
     private fetchExpenseService;
     private updateExpenseService;

     constructor() {
          this.fetchExpenseService = new FetchExpenseService();
          this.updateExpenseService = new UpdateExpenseService();
     };


     async delete(id: number): Promise<Expense | null> {
          const Expense = await this.fetchExpenseService.getById(id);

          const dataToDeleted = {
               deleted_at: new Date(),
          };

          const ExpenseDeleted = await this.updateExpenseService.update(Expense, dataToDeleted);

          return ExpenseDeleted;
     };
}