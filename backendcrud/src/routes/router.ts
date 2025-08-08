import { Router } from 'express';

const router = Router();

import notesRoutes from './notesRoute';
import userRoutes from './userRoute';

const routes = [
  {
    path: '/notes',
    route: notesRoutes,
  },
  {
    path: '/user',
    route: userRoutes,
  },
];

routes.forEach((r) => {
  router.use(r.path, r.route);
});

export default router;
