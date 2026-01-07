import { User } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { UserAuth } from "@/types/user.type";

export default class UserRepository {
  static async create(data: UserAuth): Promise<User> {
    return await prisma.user.create({
      data
    })
  }

  static async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: {
        email
      }
    })
  }
}