import ApplicationService from "@/services/application.service";
import errorHandler from "@/utils/error-handler";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;

    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const result = await ApplicationService.findAll(page, limit)

    return NextResponse.json(result)
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = await ApplicationService.create(body)

    return NextResponse.json({ data })
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}