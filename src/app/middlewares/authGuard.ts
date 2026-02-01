import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import status from "http-status";

import prisma from "../utils/prisma";
import { sendResponse } from "../utils/catchAsync";

interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}

export const authGuard = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return sendResponse(res, {
        statusCode: status.UNAUTHORIZED,
        success: false,
        message: "Access token is required",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET!
    ) as JwtPayload;

    // Check if user exists and is active
    const user = await prisma.user.findFirst({
      where: {
        id: decoded.userId,
        isEnabled: true,
        isDeleted: false,
      },
    });

    if (!user) {
      return sendResponse(res, {
        statusCode: status.UNAUTHORIZED,
        success: false,
        message: "User not found or inactive",
      });
    }

    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    return sendResponse(res, {
      statusCode: status.UNAUTHORIZED,
      success: false,
      message: "Invalid or expired token",
    });
  }
};
