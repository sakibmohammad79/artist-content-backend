import { Request, Response } from "express";
import { ContentService } from "./content.service";
import { catchAsync } from "../../utils/sendResponse";
import { sendResponse } from "../../utils/catchAsync";
import status from "http-status";

const createContent = catchAsync(async (req: Request, res: Response) => {
  // Extract userId from the authGuard decoded token
  const artistId = req.user.userId;
  const result = await ContentService.createContentIntoDB(artistId, req.body);

  sendResponse(res, {
    statusCode: status.CREATED,
    success: true,
    message: "Content submitted successfully",
    data: result,
  });
});

const getMyContent = catchAsync(async (req: Request, res: Response) => {
  const artistId = req.user.userId;
  const result = await ContentService.getMyContentFromDB(artistId);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "My content fetched successfully",
    data: result,
  });
});

const getAllContent = catchAsync(async (_req: Request, res: Response) => {
  const result = await ContentService.getAllContentFromDB();

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "All content fetched successfully",
    data: result,
  });
});

const updateContentStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status: contentStatus } = req.body;

  const result = await ContentService.updateContentStatusIntoDB(
    id,
    contentStatus
  );

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Content status updated successfully",
    data: result,
  });
});

const updateContentMetrics = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params; // contentId
  const result = await ContentService.updateContentMetricsIntoDB(id, req.body);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Content metrics updated successfully",
    data: result,
  });
});

const deleteContent = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ContentService.deleteContentFromDB(id);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Content deleted successfully",
    data: result,
  });
});

export const ContentController = {
  createContent,
  getMyContent,
  getAllContent,
  updateContentStatus,
  updateContentMetrics,
  deleteContent,
};
