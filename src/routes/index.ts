import express from 'express';
import authRoute from "./login/auth.route";
import expenseRoute from "./expense/expense.route";
import incomeRoute from "./income/income.route";
import dashboardRoute from "./dashboard/dashboard.route";

const router = express.Router();

router.use("/auth", authRoute);
router.use("/expenses", expenseRoute);
router.use("/incomes", incomeRoute);
router.use("/dashboard", dashboardRoute);

export default router;