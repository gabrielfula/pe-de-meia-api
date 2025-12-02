import { Income } from "@prisma/client";
import { IncomeRepository } from "../../repositories/income.repository";

export class FetchIncomeService {
     private IncomeRepository;

     constructor() {
          this.IncomeRepository = new IncomeRepository();
     };


     async index(userId: number): Promise<Income[]> {
          const income = await this.IncomeRepository.list(userId);

          return income;
     };

     async getById(id: number): Promise<Income> {
          const income = await this.IncomeRepository.findById(id);

          if (!income) {
               throw Error("A Renda não foi encontrada");
          };

          return income;
     };
}