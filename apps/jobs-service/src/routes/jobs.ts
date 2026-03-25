import { Router } from 'express';
import { getJobs, createJob, updateJob, applyJob, getPipeline, updateApplicationStage, matchCandidate } from '../controllers/jobs';

const router: Router = Router();

// Job Offers CRUD
router.get('/', getJobs as any);
router.post('/', createJob as any);
router.put('/:id', updateJob as any);

// Applications
router.post('/:id/apply', applyJob as any);
router.get('/:id/pipeline', getPipeline as any);
router.put('/applications/:appId/stage', updateApplicationStage as any);

// AI Features
router.post('/:id/match', matchCandidate as any);

export default router;
