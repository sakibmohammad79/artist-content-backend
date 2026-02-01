import { Content, ContentStatus } from "@prisma/client";
import prisma from "../../utils/prisma";

// Create new content

const createContentIntoDB = async (artistId: string, data: Content) => {
  const result = await prisma.content.create({
    data: {
      title: data.title,
      description: data.description,
      contentLink: data.contentLink,
      artistId: artistId,
      status: ContentStatus.PENDING, // Always defaults to PENDING on creation
    },
  });
  return result;
};

//View only their own content
const getMyContentFromDB = async (artistId: string) => {
  const result = await prisma.content.findMany({
    where: {
      artistId: artistId,
    },
    include: {
      metrics: true, // Includes view/revenue data if available
    },
  });
  return result;
};

//Get all submissions from all artists
const getAllContentFromDB = async () => {
  const result = await prisma.content.findMany({
    include: {
      artist: {
        select: {
          email: true,
          role: true,
        },
      },
      metrics: true,
    },
  });
  return result;
};

// Update content status (Approve/Upload)
const updateContentStatusIntoDB = async (id: string, status: ContentStatus) => {
  const content = await prisma.content.findUnique({ where: { id } });
  if (!content) throw new Error("Content record not found");

  const result = await prisma.content.update({
    where: { id },
    data: { status },
  });
  return result;
};

// Add or update platform metrics (Views/Revenue)
const updateContentMetricsIntoDB = async (
  contentId: string,
  metricData: { platformName: string; viewCount: number; revenue: number }
) => {
  // Check if metric for this platform already exists for this content
  const existingMetric = await prisma.metric.findFirst({
    where: { contentId, platformName: metricData.platformName },
  });

  if (existingMetric) {
    return await prisma.metric.update({
      where: { id: existingMetric.id },
      data: metricData,
    });
  }

  return await prisma.metric.create({
    data: {
      ...metricData,
      contentId: contentId,
    },
  });
};

//Delete content record
const deleteContentFromDB = async (id: string) => {
  const result = await prisma.content.delete({
    where: { id },
  });
  return result;
};

export const ContentService = {
  createContentIntoDB,
  getMyContentFromDB,
  getAllContentFromDB,
  updateContentStatusIntoDB,
  updateContentMetricsIntoDB,
  deleteContentFromDB,
};
