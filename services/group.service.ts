import { Group } from "@/generated/prisma/client";
import GroupRepository from "@/repositories/group.repository";

export default class GroupService {
  static async findAll(): Promise<Group[]> {
    return await GroupRepository.findAll()
  }
}