import express from 'express';
import { ExpenseController } from '../../http/controllers/expense.controller';

const router = express.Router();

const expenseController = new ExpenseController();

router.post('/create', expenseController.create);
router.get('/', expenseController.index);
router.delete('/:id', expenseController.cancel);
router.put('/edit/:id', expenseController.edit);


export default router;