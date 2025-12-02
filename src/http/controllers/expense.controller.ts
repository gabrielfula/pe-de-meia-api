import { Request, Response } from "express";
import { FetchExpenseService } from "../../services/expense/fetch-expense.service";
import { CreateExpenseService } from "../../services/expense/create-expense.service";
import { DeleteExpenseService } from "../../services/expense/delete-expense.service";
import { UpdateExpenseService } from "../../services/expense/update-expense.service";
import { ExpenseListResponse } from "../responses/expense/expense.response";

export class ExpenseController {
     private fetchExpenseService;
     private createExpenseService;
     private deleteExpenseService;
     private updateExpenseService;

     constructor() {
          this.fetchExpenseService  = new FetchExpenseService();
          this.createExpenseService = new CreateExpenseService();
          this.deleteExpenseService = new DeleteExpenseService();
          this.updateExpenseService = new UpdateExpenseService();
     }

     public index = async (req: Request, res: Response) => {
          const Expenses = await this.fetchExpenseService.index(Number(req.headers["user_id"]));

          res
          .status(200)
          .json({
               data: ExpenseListResponse.serialize(Expenses)
          });
     };

     public create = async (req: Request, res: Response) => {

          const userId = Number(req.headers["user_id"]);

          const data = {
               ...req.body,
               userId,
          };

          await this.createExpenseService.index(data);

          res
          .status(200)
          .json({
               "message": "Criado com sucesso!" ,
          });
     };

     public cancel = async (req: Request, res: Response) => {

          await this.deleteExpenseService.delete(parseInt(req.params.id));

          res
          .status(200)
          .json({ 
               "message": "Deletado com sucesso!",
          });
     };

     public edit = async (req: Request, res: Response) => {

          const Expense = await this.updateExpenseService.edit(parseInt(req.params.id), req.body);

          res
          .status(200)
          .json({ 
               "message": "Atualizado com sucesso!",
               data: ExpenseListResponse.serialize(Expense),
          });
     };
}
