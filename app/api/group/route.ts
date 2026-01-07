import GroupService from "@/services/group.service";
import errorHandler from "@/utils/error-handler";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await GroupService.findAll()

    return NextResponse.json({ data })
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}