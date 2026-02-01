import { Request, Response } from "express";

import { catchAsync } from "../../utils/sendResponse";
import { sendResponse } from "../../utils/catchAsync";
import status from "http-status";
import { MetricService } from "./metrics.service";

const upsertMetric = catchAsync(async (req: Request, res: Response) => {
  const { contentId } = req.params;
  const result = await MetricService.upsertMetricIntoDB(contentId, req.body);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Platform metrics recorded successfully",
    data: result,
  });
});

const getMetricsByContent = catchAsync(async (req: Request, res: Response) => {
  const { contentId } = req.params;
  const result = await MetricService.getMetricsByContentIdFromDB(contentId);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Content metrics fetched successfully",
    data: result,
  });
});

const deleteMetric = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await MetricService.deleteMetricFromDB(id);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Metric entry deleted successfully",
    data: result,
  });
});

const getGlobalSummary = catchAsync(async (_req: Request, res: Response) => {
  const result = await MetricService.getGlobalMetricsSummaryFromDB();

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Global revenue summary fetched successfully",
    data: {
      totalViews: result._sum.viewCount || 0,
      totalRevenue: result._sum.revenue || 0,
    },
  });
});

export const MetricController = {
  upsertMetric,
  getMetricsByContent,
  deleteMetric,
  getGlobalSummary,
};
