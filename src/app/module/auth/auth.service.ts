import status from "http-status";
import prisma from "../../utils/prisma";

import { Secret } from "jsonwebtoken";
import { AppError } from "../../error/AppError";
import {
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/auth";

//Login User
const loginUser = async (credentials: any) => {
  const { email, password } = credentials;
  // Find user with profiles
  const user = await prisma.user.findUnique({
    where: {
      email,
      isEnabled: true,
      isDeleted: false,
    },
  });
  if (!user) {
    throw new AppError(status.UNAUTHORIZED, "Invalid credentials");
  }
  // Verify password
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new AppError(status.UNAUTHORIZED, "Invalid credentials");
  }

  // Generate access token
  const jwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = generateAccessToken(
    jwtPayload,
    process.env.ACCESS_TOKEN_SECRET as Secret,
    process.env.ACCESS_TOKEN_SECRET_EXP as string
  );
  // Generate refresh token
  const refreshToken = generateRefreshToken(
    jwtPayload,
    process.env.REFRESH_TOKEN_SECRET as Secret,
    process.env.REFRESH_TOKEN_SECRET_EXP as string
  );

  return {
    accessToken,
    refreshToken,
  };
};

// Refresh token
const refreshToken = async (token: string) => {
  let decodedData;

  try {
    decodedData = verifyRefreshToken(
      token,
      process.env.REFRESH_TOKEN_SECRET_EXP as Secret
    );
  } catch (error) {
    throw new Error("You are not authorized!");
  }

  //check if user delete
  const userData = await prisma.user.findUniqueOrThrow({
    where: {
      email: decodedData?.email,
      isEnabled: true,
      isDeleted: false,
    },
  });

  const jwtPayload = {
    userId: userData.id,
    email: userData.email,
    role: userData.role,
  };
  const accessToken = generateAccessToken(
    jwtPayload,
    process.env.ACCESS_TOKEN_SECRET as Secret,
    process.env.ACCESS_TOKEN_SECRET_EXP as string
  );

  return {
    accessToken,
  };
};

// Get User profile using access token
export const getUserProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new AppError(status.NOT_FOUND, "User not found.");
  }

  return user;
};

export const AuthService = {
  loginUser,
  refreshToken,
  getUserProfile,
};
