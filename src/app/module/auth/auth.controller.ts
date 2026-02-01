import { Request, Response } from "express";

import { AuthService } from "./auth.service";
import status from "http-status";
import { catchAsync } from "../../utils/sendResponse";
import { sendResponse } from "../../utils/catchAsync";

const userLogin = catchAsync(async (req: Request, res: Response) => {
  const credentials = req.body;
  const result = await AuthService.loginUser(credentials);
  const { refreshToken } = result;
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Login User successful",
    data: {
      accessToken: result.accessToken,
    },
  });
});

export const refreshToken = catchAsync(async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies;
  const result = await AuthService.refreshToken(refreshToken);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Access token generated successfully!",
    data: result,
  });
});

const GetUserProfile = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId!;
  const result = await AuthService.getUserProfile(userId);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "User retrieved successfully",
    data: result,
  });
});

export const AuthController = {
  userLogin,
  refreshToken,
  GetUserProfile,
};
