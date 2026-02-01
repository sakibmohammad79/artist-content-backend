import { Request, Response, NextFunction } from "express";

import status from "http-status";
import { sendResponse } from "../utils/catchAsync";

export const roleGuard = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): any => {
    if (!req.user) {
      return sendResponse(res, {
        statusCode: status.UNAUTHORIZED,
        success: false,
        message: "Authentication required",
      });
    }
    console.log(req.user.role);
    if (!allowedRoles.includes(req.user.role)) {
      return sendResponse(res, {
        statusCode: status.FORBIDDEN,
        success: false,
        message: "Insufficient permissions",
      });
    }
    next();
  };
};
