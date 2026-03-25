import { Router } from 'express';
import { getProfile, updateProfile, uploadCv } from '../controllers/user';

const router: Router = Router();

// In a real app, these would be protected by an authenticate middleware
router.get('/profile/:id', getProfile as any);
router.put('/profile/:id', updateProfile as any);
router.post('/cv/upload', uploadCv as any);

export default router;
