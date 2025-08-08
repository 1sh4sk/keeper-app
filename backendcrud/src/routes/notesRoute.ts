import { Router } from 'express';
import {
  createNote,
  deleteAllNotes,
  deleteNote,
  getAllNotes,
  getAllUserNotes,
  getNote,
  updateNote,
} from '../controllers/notesController';
import { authenticateToken } from '../middlewares/authToken';

const router = Router();

router.get('/getallnotes', getAllNotes);
router.use(authenticateToken);

router
  .post('/createnote', createNote)
  .get('/getnote', getNote)
  .put('/updatenote', updateNote)
  .delete('/deletenote', deleteNote);
router.delete('/deletemany', deleteAllNotes);
router.get('/getuserallnotes', getAllUserNotes);

export default router;
