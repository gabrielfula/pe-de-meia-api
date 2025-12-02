import { Expense } from "@prisma/client";
import prisma from "../configs/prisma";

export class ExpenseRepository {
     private prisma;

     constructor() {
          this.prisma = prisma;
     };

     async list(userId: number): Promise<Expense[]> {
          return await this.prisma.expense.findMany({
               where: {
                    userId: userId,
                    deleted_at: null,
               }
          });
     }

     async create(data: any): Promise<Expense | any> {
          return await this.prisma.expense.create({
               data: {
                    categoryId: data.categoryId,
                    userId: data.userId,
                    description: data.description,
                    date: new Date(),
                    value: data.value,
               },
               include: {
                    user: true,
               }
          });
     };

     async findById(id: number): Promise<Expense | null> {
          return await this.prisma.expense.findFirst({
               where: {
                    idExpense: id,
               },
          });
     }

     async update(expense: Expense, data: any): Promise<Expense | null> {
          return await this.prisma.expense.update({
               where: expense,
               data
          });
     }
}