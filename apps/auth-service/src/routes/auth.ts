import { Router } from 'express';
import { register, login, refresh } from '../controllers/auth';

const router: Router = Router();

router.post('/register', register as any);
router.post('/login', login as any);
router.post('/refresh', refresh as any);

export default router;
