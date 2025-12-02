import { Income } from "@prisma/client";
import { UpdateIncomeService } from "./update-income.service";
import { FetchIncomeService } from "./fetch-income.service";

export class DeleteIncomeService {
     private FetchIncomeService;
     private updateIncomeService;

     constructor() {
          this.FetchIncomeService  = new FetchIncomeService();
          this.updateIncomeService = new UpdateIncomeService();
     };


     async delete(id: number): Promise<Income | null> {
          const income = await this.FetchIncomeService.getById(id);

          const dataToDeleted = {
               deleted_at: new Date(),
          };

          const incomeDeleted = await this.updateIncomeService.update(income, dataToDeleted);

          return incomeDeleted;
     };
}