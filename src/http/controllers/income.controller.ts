import { Request, Response } from "express";

import { ExpenseListResponse } from "../responses/expense/expense.response";
import { FetchIncomeService } from "../../services/income/fetch-income.service";
import { CreateIncomeService } from "../../services/income/create-income.service";
import { DeleteIncomeService } from "../../services/income/delete-income.service";
import { UpdateIncomeService } from "../../services/income/update-income.service";

export class IncomeController {
     private fetchIncomeService;
     private createIncomeService;
     private deleteIncomeService;
     private updateIncomeService;

     constructor() {
          this.fetchIncomeService  = new FetchIncomeService();
          this.createIncomeService = new CreateIncomeService();
          this.deleteIncomeService = new DeleteIncomeService();
          this.updateIncomeService = new UpdateIncomeService();
     }

     public index = async (req: Request, res: Response) => {

          const Expenses = await this.fetchIncomeService.index(Number(req.headers["user_id"]));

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

          await this.createIncomeService.index(data);

          res
          .status(200)
          .json({
               "message": "Criado com sucesso!" ,
          });
     };

     public cancel = async (req: Request, res: Response) => {

          await this.deleteIncomeService.delete(parseInt(req.params.id));

          res
          .status(200)
          .json({ 
               "message": "Deletado com sucesso!",
          });
     };

     public edit = async (req: Request, res: Response) => {

          const Expense = await this.updateIncomeService.edit(parseInt(req.params.id), req.body);

          res
          .status(200)
          .json({ 
               "message": "Atualizado com sucesso!",
               data: ExpenseListResponse.serialize(Expense),
          });
     };
}
