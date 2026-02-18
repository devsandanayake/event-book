import jwt, { type SignOptions } from 'jsonwebtoken';
import env from './env.js';

export function signJwt(
  payload: Record<string, unknown>,
  expiresIn: SignOptions['expiresIn'] = '1h'
): string {
  if (!env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
  }

  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn,
  });
}

export function verifyJwt<T = unknown>(token: string): T | null {
  try {
    if (!env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not defined');
    }

    return jwt.verify(token, env.JWT_SECRET) as T;
  } catch {
    return null;
  }
}