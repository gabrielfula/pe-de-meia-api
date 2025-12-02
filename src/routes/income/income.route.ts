import express from 'express';
import { IncomeController } from '../../http/controllers/income.controller';

const router = express.Router();

const incomeController = new IncomeController();

router.post('/create', incomeController.create);
router.get('/', incomeController.index);
router.delete('/:id', incomeController.cancel);
router.put('/edit/:id', incomeController.edit);


export default router;