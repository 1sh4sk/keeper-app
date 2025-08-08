import { Request, Response } from 'express';
import { userModel } from '../models/userModel';
import bcrypt from 'bcryptjs';
import { generateToken } from '../middlewares/authToken';
import { v4 as uuidv4 } from 'uuid';

export const createUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string;
    };

    if (!name || !email || !password) {
      throw new Error('name, email, or password is missing');
    }

    const existingUser = await userModel.exists({ email });

    if (existingUser) {
      res.status(409).json({ message: 'User already exists, please login' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const id = uuidv4();

    console.log(id);

    const userData = {
      _id: id,
      name,
      email,
      password: hashedPassword,
    };

    await userModel.create(userData);
    const token = generateToken(userData); // Optional: you can return it if needed

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal Server Error', error });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email && !password)
      throw new Error('please enter both email and password');

    const emailExists = await userModel.findOne({ email });

    if (!emailExists) throw new Error('user does not exist, kindly register');
    const passMatch = await bcrypt.compare(password, emailExists.password);

    if (!passMatch) throw new Error('Inalid credentials');

    const userData = {
      _id: emailExists._id,
      name: emailExists.name,
      email: emailExists.email,
      password: emailExists.password,
    };
    const token = generateToken(userData);

    res.status(200).json({ token, emailExists, message: 'Login successful' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.query.id as string;
    const userExists = await userModel.exists({ _id: id });
    if (!userExists) {
      res.status(404).json({ message: 'user does not exist!' });
      return;
    }
    const deletedUser = await userModel.findByIdAndDelete({ _id: id });
    res.status(200).json({ deletedUser, message: 'user deleted successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const getUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.query.id;

    const userExists = await userModel.findById({ _id: id });

    if (!userExists) {
      res.status(404).send({ message: 'user does not exist!' });
    }

    res.status(200).json({ userExists });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

export const updateUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const updateData = req.body;
    const id = req.query.id;

    const updatedUser = await userModel.findByIdAndUpdate(
      { _id: id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    res.status(200).json({
      message: 'User updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};
