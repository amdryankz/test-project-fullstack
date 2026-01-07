import UserService from "@/services/user.service";
import { exclude, UserAuth } from "@/types/user.type";
import errorHandler from "@/utils/error-handler";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body: UserAuth = await req.json()
    const user = await UserService.register(body)

    return NextResponse.json({ data: exclude(user, ['password']) })
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}