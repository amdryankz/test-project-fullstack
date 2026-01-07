import { Application, RiskStatus } from "@/generated/prisma/client";
import ApplicationRepository from "@/repositories/application.repository";
import GroupRepository from "@/repositories/group.repository";
import { ApplicationDTO } from "@/types/application.type";
import { NotFoundError } from "@/utils/custom-error";
import { applicationSchema } from "@/validations/application.validation";

interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export default class ApplicationService {
  static async findAll(page: number, limit: number): Promise<PaginatedResponse<Application>> {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      ApplicationRepository.findAll(skip, limit),
      ApplicationRepository.count()
    ]);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  static async findById(id: number): Promise<Application | null> {
    const data = await ApplicationRepository.findById(id)

    if (!data) {
      throw new NotFoundError()
    }

    return data
  }

  static async create(data: ApplicationDTO): Promise<Application> {
    applicationSchema.parse(data)
    const options = await GroupRepository.findAllGroupOption(data.optionIds)

    let totalScore = 0;
    options.forEach(opt => {
      const groupWeight = opt.groupItem.group.weight / 100; // Bobot B
      const itemWeight = opt.groupItem.weight / 100;       // Bobot D
      const optionScore = opt.weight;                      // Bobot F

      totalScore += (groupWeight * itemWeight * optionScore);
    });

    let riskStatus: RiskStatus = "HIGH";
    if (totalScore > 70) riskStatus = "LOW";
    else if (totalScore >= 55) riskStatus = "MEDIUM";

    return await ApplicationRepository.create({ ...data, totalScore, riskStatus })
  }

  static async update(id: number, data: ApplicationDTO): Promise<Application> {
    applicationSchema.parse(data)
    const app = await this.findById(id)

    const options = await GroupRepository.findAllGroupOption(data.optionIds)

    let totalScore = 0;
    options.forEach(opt => {
      const groupWeight = opt.groupItem.group.weight / 100; // Bobot B
      const itemWeight = opt.groupItem.weight / 100;       // Bobot D
      const optionScore = opt.weight;                      // Bobot F

      totalScore += (groupWeight * itemWeight * optionScore);
    });

    let riskStatus: RiskStatus = "HIGH";
    if (totalScore > 70) riskStatus = "LOW";
    else if (totalScore >= 55) riskStatus = "MEDIUM";

    return await ApplicationRepository.update(app!.id, { ...data, totalScore, riskStatus })
  }

  static async delete(id: number): Promise<Application> {
    const data = await this.findById(id)

    return await ApplicationRepository.delete(data!.id)
  }
}