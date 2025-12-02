import { Income } from "@prisma/client";
import prisma from "../configs/prisma";

export class IncomeRepository {
     private prisma;

     constructor() {
          this.prisma = prisma;
     };

     async list(userId: number): Promise<Income[]> {
          return await this.prisma.income.findMany({
               where: {
                    userId: userId,
                    deleted_at: null,
               }
          });
     }      

     async create(data: any): Promise<Income | any> {
          return await this.prisma.income.create({
               data: {
                    userId: data.userId,
                    description: data.description,
                    date: new Date(),
                    value: data.value,
               },
          });  
     };

     async findById(id: number): Promise<Income | null> {
          return await this.prisma.income.findFirst({
              where: {
                idIncome: id,
              },
          });
     }

     async update(income: Income, data: any): Promise<Income | null> {
          return await this.prisma.income.update({
               where: income,
               data
          });
     }
}