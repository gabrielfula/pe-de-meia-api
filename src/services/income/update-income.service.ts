import { Income } from "@prisma/client";
import { FetchIncomeService } from "./fetch-income.service";
import { IncomeRepository } from "../../repositories/income.repository";

export class UpdateIncomeService {
     private IncomeRepository;
     private FetchIncomeService;

     constructor() {
          this.IncomeRepository   = new IncomeRepository();
          this.FetchIncomeService = new FetchIncomeService();
     };


     async update(Income: Income, data: any): Promise<Income | null> {

          const income = await this.IncomeRepository.update(Income, data);

          return income;
     };

     async edit(id: number, data: any): Promise<Income | null> {

          const income = await this.FetchIncomeService.getById(id);

          const incomeUpdated = await this.IncomeRepository.update(income, data);

          return incomeUpdated;
     };
}