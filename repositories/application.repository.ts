import { Application } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { ApplicationDTO } from "@/types/application.type";

export default class ApplicationRepository {
  static async findAll(skip: number, take: number): Promise<Application[]> {
    return await prisma.application.findMany({
      where: {
        isDeleted: false
      },
      skip,
      take,
    })
  }

  static async count(): Promise<number> {
    return await prisma.application.count({
      where: {
        isDeleted: false
      }
    })
  }

  static async findById(id: number): Promise<Application | null> {
    return await prisma.application.findUnique({
      where: {
        id,
        isDeleted: false
      },
      include: {
        applicationInformations: {
          include: {
            groupItemOption: {
              include: {
                groupItem: {
                  include: {
                    group: true
                  }
                }
              }
            }
          }
        }
      }
    })
  }

  static async create(data: ApplicationDTO): Promise<Application> {
    const no = await prisma.application.count() + 1
    return await prisma.application.create({
      data: {
        no,
        name: data.name,
        birthPlace: data.birthPlace,
        birthDate: new Date(data.birthDate),
        gender: data.gender,
        postCode: data.postCode,
        address: data.address,
        totalScore: data.totalScore,
        riskStatus: data.riskStatus,
        applicationInformations: {
          create: data.optionIds.map(id => ({
            groupItemOptionId: id
          }))
        }
      }
    })
  }

  static async update(id: number, data: ApplicationDTO): Promise<Application> {
    return await prisma.application.update({
      where: {
        id
      },
      data: {
        no: data.no,
        name: data.name,
        birthPlace: data.birthPlace,
        birthDate: new Date(data.birthDate),
        gender: data.gender,
        postCode: data.postCode,
        address: data.address,
        totalScore: data.totalScore,
        riskStatus: data.riskStatus,
        applicationInformations: {
          deleteMany: {},
          create: data.optionIds.map(id => ({
            groupItemOptionId: id
          }))
        }
      }
    })
  }

  static async delete(id: number): Promise<Application> {
    return await prisma.application.update({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })
  }
}