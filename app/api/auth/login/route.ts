import UserService from "@/services/user.service";
import { UserAuth } from "@/types/user.type";
import errorHandler from "@/utils/error-handler";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body: UserAuth = await req.json()
    const token = await UserService.login(body)

    return NextResponse.json({ token })
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}