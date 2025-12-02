import { Request, Response } from "express";

import { FetchDashboardService } from "../../services/dashboard/fetch-dashboard.service";

export class DashboardController {
     private fetchDashboardService;

     constructor() {
          this.fetchDashboardService = new FetchDashboardService();
     }

     public index = async (req: Request, res: Response) => {
          const expenses = await this.fetchDashboardService.index(Number(req.headers["user_id"]));

          res
          .status(200)
          .json({
               data: expenses
          });
     };

}
