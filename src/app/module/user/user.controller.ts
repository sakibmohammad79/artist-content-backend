import { sendResponse } from "../../utils/catchAsync";
import { catchAsync } from "../../utils/sendResponse";
import { UserService } from "./user.service";
import { Response, Request } from "express";

const createUsers = catchAsync(async (req: Request, res: Response) => {
  const result = await UserService.createUserIntoDB(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users fetched successfully",
    data: result,
  });
});
const getAllUsers = catchAsync(async (_req: Request, res: Response) => {
  const result = await UserService.getAllUserFromDB();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users fetched successfully",
    data: result,
  });
});
const getAllArtist = catchAsync(async (_req: Request, res: Response) => {
  const result = await UserService.getAllArtistFromDB();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Artist fetched successfully",
    data: result,
  });
});
const getAllAdmin = catchAsync(async (_req: Request, res: Response) => {
  const result = await UserService.getAllAdminFromDB();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users fetched successfully",
    data: result,
  });
});

const updateUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await UserService.updateUserIntoDB(id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users update successfully",
    data: result,
  });
});
const enableUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await UserService.enableUserIntoDB(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users enable successfully",
    data: result,
  });
});
const disableUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await UserService.disableUserIntoDB(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users disable successfully",
    data: result,
  });
});
const softDeleteUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await UserService.softDeleteUser(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users delete successfully",
    data: result,
  });
});

export const UserController = {
  createUsers,
  getAllUsers,
  getAllAdmin,
  getAllArtist,
  updateUser,
  enableUser,
  disableUser,
  softDeleteUser,
};
