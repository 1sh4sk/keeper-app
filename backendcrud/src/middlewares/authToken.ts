import { NextFunction, Request, RequestHandler, Response } from 'express';
import jwt, { JwtPayload, Secret, SignOptions } from 'jsonwebtoken';

// User data
interface UserData {
  _id: string;
  name: string;
  email: string;
  password: string;
}

// Custom payload
export interface CustomJwtPayload extends JwtPayload {
  _id: string;
  name: string;
  email: string;
  password: string;
}

// Generate JWT token
export const generateToken = (data: UserData): string => {
  const jwtKey = process.env.JWT_KEY;
  const jwtExpire = process.env.JWT_EXPIRE;

  if (!jwtKey || !jwtExpire) {
    throw new Error(
      'JWT_KEY or JWT_EXPIRE not defined in environment variables'
    );
  }

  const signOptions: SignOptions = {
    expiresIn: jwtExpire as `${number}${'s' | 'm' | 'h' | 'd'}`,
  };

  return jwt.sign(data, jwtKey as Secret, signOptions);
};

interface CustomRequest extends Request {
  user?: JwtPayload;
}

export const authenticateToken: RequestHandler = (
  req: CustomRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.header('Authorization');
  const token = authHeader?.split(' ')[1] || '';

  if (!token) {
    res.status(401).json({ message: 'Access denied: No token provided' });
  }

  const jwtKey = process.env.JWT_KEY;
  if (!jwtKey) {
    throw new Error('JWT_KEY is not defined in environment variables');
  }

  try {
    const decoded = jwt.verify(token, jwtKey) as JwtPayload;
    // console.log('decoded from authenticate', decoded);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Token verification failed:', error);
    res.status(403).json({ message: 'Invalid or expired token', error });
  }
};
