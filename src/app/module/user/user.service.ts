import { Role, User } from "@prisma/client";
import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";
const createUserIntoDB = async (data: User) => {
  const hashedPassword = bcrypt.hashSync(data.password, 12);
  const createUserData = prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
    },
  });
  return createUserData;
};

const getAllUserFromDB = async () => {
  const allUser = await prisma.user.findMany({
    where: {
      isDeleted: false,
      isEnabled: true,
    },
  });
  return allUser;
};

const getAllArtistFromDB = async () => {
  const allArtist = await prisma.user.findMany({
    where: {
      role: Role.ARTIST,
      isDeleted: false,
      isEnabled: true,
    },
  });
  return allArtist;
};

const getAllAdminFromDB = async () => {
  const admin = await prisma.user.findMany({
    where: {
      role: Role.ADMIN,
      isDeleted: false,
      isEnabled: true,
    },
  });
  return admin;
};

const updateUserIntoDB = async (id: string, data: any) => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  if (!user) {
    throw new Error("User not found");
  }
  const updateUser = await prisma.user.update({
    where: { id },
    data: data,
  });
  return updateUser;
};

const enableUserIntoDB = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id,
      isEnabled: false,
    },
  });
  if (!user) {
    throw new Error("User not found");
  }
  const result = prisma.user.update({
    where: { id },
    data: {
      isEnabled: true,
    },
  });
  return result;
};

const disableUserIntoDB = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
      isEnabled: true,
    },
  });
  if (!user) {
    throw new Error("User not found");
  }
  const result = prisma.user.update({
    where: { id },
    data: {
      isEnabled: false,
    },
  });
  return result;
};

const softDeleteUser = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
      isDeleted: false,
    },
  });
  if (!user) {
    throw new Error("User not found");
  }

  const deleteUser = await prisma.user.update({
    where: { id },
    data: { isDeleted: true },
  });
  return deleteUser;
};

export const UserService = {
  getAllUserFromDB,
  createUserIntoDB,
  getAllArtistFromDB,
  getAllAdminFromDB,
  enableUserIntoDB,
  disableUserIntoDB,
  updateUserIntoDB,
  softDeleteUser,
};
