import { Router } from 'express';
import { LinkedInAuthController } from '../controllers/linkedin-auth.controller';

const router = Router();
const linkedinAuthController = new LinkedInAuthController();

// OAuth Routes
router.get('/auth', linkedinAuthController.redirect);
router.get('/auth/callback', linkedinAuthController.callback);

export default router;
