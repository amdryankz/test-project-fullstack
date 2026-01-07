import ApplicationService from "@/services/application.service"
import errorHandler from "@/utils/error-handler"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: number }> }) {
  try {
    const { id } = await params;
    const data = await ApplicationService.findById(Number(id))

    return NextResponse.json({ data })
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: number }> }) {
  try {
    const { id } = await params;
    const body = await req.json()
    const data = await ApplicationService.update(Number(id), body)

    return NextResponse.json({ data })
  } catch (err) {
    console.log(err);

    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: number }> }) {
  try {
    const { id } = await params;
    const data = await ApplicationService.delete(Number(id))

    return NextResponse.json({ data })
  } catch (err) {
    const { message, status } = errorHandler(err)
    return NextResponse.json({ message }, { status })
  }
}