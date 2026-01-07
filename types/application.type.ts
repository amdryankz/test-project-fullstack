import { Gender, RiskStatus } from "@/generated/prisma/enums";

export interface ApplicationDTO {
  no: number,
  name: string,
  birthPlace: string,
  birthDate: Date,
  gender: Gender,
  postCode: number,
  address: string,
  totalScore: number,
  riskStatus: RiskStatus,
  optionIds: number[]
}