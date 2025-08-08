import { Router } from 'express';
import {
  createUser,
  deleteUser,
  getUser,
  loginUser,
  updateUser,
} from '../controllers/userController';

const router = Router();

router
  .post('/createuser', createUser)
  .delete('/deleteuser', deleteUser)
  .get('/getuser', getUser)
  .put('/updateuser', updateUser);
router.post('/loginuser', loginUser);

export default router;
