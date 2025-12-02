import { Income } from "@prisma/client";
import { IncomeRepository } from "../../repositories/income.repository";

export class CreateIncomeService {
     private IncomeRepository;

     constructor() {
          this.IncomeRepository = new IncomeRepository();
     };


     async index(data: any): Promise<Income> {

          const income = await this.IncomeRepository.create(data);

          return income;
     };
}