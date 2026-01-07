import { Group } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";

export default class GroupRepository {
  static async findAll(): Promise<Group[]> {
    return await prisma.group.findMany({
      include: {
        groupItems: {
          include: {
            groupItemOptions: true
          }
        },
      }
    })
  }

  static async findAllGroupOption(optionIds: number[]) {
    return await prisma.groupItemOption.findMany({
      where: {
        id: {
          in: optionIds
        }
      },
      include: {
        groupItem: {
          include: {
            group: true
          }
        }
      }
    });
  }
}