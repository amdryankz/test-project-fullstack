import { User } from "@/generated/prisma/client";
import UserRepository from "@/repositories/user.repository";
import { UserAuth } from "@/types/user.type";
import { BadRequestError } from "@/utils/custom-error";
import { userSchema } from "@/validations/user.validation";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

export default class UserService {
  static async register(data: UserAuth): Promise<User> {
    userSchema.parse(data)

    const emailExist = await UserRepository.findByEmail(data.email)

    if (emailExist) {
      throw new BadRequestError("Email already exists")
    }

    data.password = await bcrypt.hash(data.password, 10)

    return await UserRepository.create(data)
  }

  static async login(data: UserAuth): Promise<string> {
    userSchema.parse(data)

    const user = await UserRepository.findByEmail(data.email)

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new BadRequestError("Invalid email or password")
    }

    const token = jwt.sign({ id: user.id }, process.env.SECRET_KEY || "")

    return token
  }
}