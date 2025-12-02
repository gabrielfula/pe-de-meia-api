import express from 'express';
import { DashboardController } from '../../http/controllers/dashboard.controller';

const router = express.Router();

const dashboardController = new DashboardController();

router.get('/', dashboardController.index);


export default router;