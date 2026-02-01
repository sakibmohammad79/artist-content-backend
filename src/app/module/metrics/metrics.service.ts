import { Metric } from "@prisma/client";
import prisma from "../../utils/prisma";

const upsertMetricIntoDB = async (contentId: string, data: Metric) => {
  const existingMetric = await prisma.metric.findFirst({
    where: {
      contentId: contentId,
      platformName: data.platformName,
    },
  });

  if (existingMetric) {
    return await prisma.metric.update({
      where: { id: existingMetric.id },
      data: {
        viewCount: data.viewCount,
        revenue: data.revenue,
      },
    });
  }

  // Create new record
  return await prisma.metric.create({
    data: {
      platformName: data.platformName,
      viewCount: data.viewCount,
      revenue: data.revenue,
      contentId: contentId,
    },
  });
};

// Get metrics for a specific content
const getMetricsByContentIdFromDB = async (contentId: string) => {
  return await prisma.metric.findMany({
    where: {
      contentId: contentId,
    },
    orderBy: {
      recordedAt: "desc",
    },
  });
};

//Update a specific metric entry by its ID
const updateMetricByIdIntoDB = async (id: string, data: Partial<Metric>) => {
  return await prisma.metric.update({
    where: { id },
    data,
  });
};

//delete metrics entry
const deleteMetricFromDB = async (id: string) => {
  return await prisma.metric.delete({
    where: { id },
  });
};

// Summary of all revenue and views across the platform
const getGlobalMetricsSummaryFromDB = async () => {
  const summary = await prisma.metric.aggregate({
    _sum: {
      viewCount: true,
      revenue: true,
    },
  });
  return summary;
};

export const MetricService = {
  upsertMetricIntoDB,
  getMetricsByContentIdFromDB,
  updateMetricByIdIntoDB,
  deleteMetricFromDB,
  getGlobalMetricsSummaryFromDB,
};
