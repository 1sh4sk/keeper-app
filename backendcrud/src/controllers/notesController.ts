import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { noteModel } from '../models/notesModel';
import { JwtPayload } from 'jsonwebtoken';

interface Note {
  userId?: string;
  title: string;
  description: string;
}
interface UserData {
  _id: string;
  name: string;
  email: string;
  password: string;
}

interface CustomRequest extends Request {
  user?: UserData;
}

export const createNote = async (
  req: CustomRequest,
  res: Response
): Promise<void> => {
  try {
    const { title, description } = req.body as {
      title?: string;
      description?: string;
    };

    const userId = req.user?._id;

    if (!title && !description) {
      throw new Error('title or description missing');
    }

    const note: Note = {
      userId,
      title: title || '',
      description: description || '',
    };

    const data = await noteModel.create(note);

    res.status(201).json({ data, message: 'note created successfully!' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const getAllNotes = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const getAllNotes = await noteModel.find();
    res.status(200).json(getAllNotes);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const deleteAllNotes = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deletedNote = await noteModel.deleteMany();
    res
      .status(200)
      .json({ deletedNote, message: 'All notes deleted successfully!' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const getAllUserNotes = async (req: CustomRequest, res: Response) => {
  try {
    const id = req.user?._id;

    const getAllUserNotes = await noteModel.find({ userId: id });

    if (getAllUserNotes.length === 0 || !getAllUserNotes) {
      res.status(404).json({ message: 'No notes found for this user.' });
      return;
    }

    res.status(200).json(getAllUserNotes);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const updateNote = async (
  req: CustomRequest,
  res: Response
): Promise<void> => {
  try {
    console.log(req.user);
    const { title, description } = req.body;
    const id = req.query.id as string;

    if (!id) throw new Error('id is not present in the query');

    const updateData = {
      title,
      description,
    };

    if (!title && !description) {
      throw new Error('Nothing to update.');
    }

    const updatedNote = await noteModel.findOneAndUpdate(
      { _id: id },
      updateData,
      {
        new: true,
      }
    );

    if (!updatedNote) {
      res.status(404).json({ message: 'Note not found' });
    }

    res
      .status(200)
      .json({ updatedNote, message: 'Note updated successfully!' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const deleteNote = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.query.id as string;
    const deleteNote = await noteModel.findOneAndDelete({ _id: id });

    if (!deleteNote) {
      res.status(404).json({ message: 'Note not found!' });
      return;
    }

    res.status(200).json({ deleteNote, message: 'Note deleted successfully!' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const getNote = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.query.id as string;
    const getNote = await noteModel.findOne({ userId: id });
    res.status(200).json({ getNote });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};
