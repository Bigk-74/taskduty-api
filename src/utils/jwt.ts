
import jwt, { SignOptions } from 'jsonwebtoken';
import crypto from 'crypto';

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return secret;
};

// GENERATE JWT — used after login
// Sent back to frontend and stored in localStorage
export const generateToken = (userId: string): string => {
  const expiresIn = (process.env.JWT_EXPIRE || '7d') as SignOptions['expiresIn'];
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn });
};

export const verifyToken = (token: string): { userId: string } => {
  return jwt.verify(token, getJwtSecret()) as { userId: string };
};

// GENERATE RANDOM TOKEN — used for email verify & password reset
// Raw token goes in the email link
// Hashed token gets stored in the database
export const generateRandomToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

// HASH TOKEN — before storing in database
export const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex');
};