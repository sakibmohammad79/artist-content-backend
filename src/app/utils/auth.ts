import bcrypt from "bcrypt";
import jwt, { Secret } from "jsonwebtoken";

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
}

/**
 * Token Pair Interface
 */
export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

/**
 * Hash Password
 */
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

/**
 * Compare Password
 */
export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(plainPassword, hashedPassword);
};

/**
 * Generate Access Token
 */
export const generateAccessToken = (
  payload: JWTPayload,
  secret: Secret,
  expiresInTime: any
): string => {
  return jwt.sign(payload, secret, {
    expiresIn: expiresInTime,
  });
};

/**
 * Generate Refresh Token
 */
export const generateRefreshToken = (
  payload: JWTPayload,
  secret: Secret,
  expiresInTime: any
): string => {
  return jwt.sign(payload, secret, {
    expiresIn: expiresInTime,
  });
};

/**
 * Verify Access Token
 */
export const verifyAccessToken = (token: string): JWTPayload => {
  try {
    return jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET as string
    ) as JWTPayload;
  } catch (error) {
    throw new Error("Invalid or expired access token");
  }
};

/**
 * Verify Refresh Token
 */
export const verifyRefreshToken = (
  token: string,
  secret: Secret
): JWTPayload => {
  try {
    return jwt.verify(token, secret) as JWTPayload;
  } catch (error) {
    throw new Error("Invalid or expired refresh token");
  }
};
