import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import prisma from "./lib/prisma";
import { UnauthorizedError } from "./utils/custom-error";
import errorHandler from "./utils/error-handler";

export async function proxy(req: NextRequest) {
  try {
    const path = req.nextUrl.pathname;
    const protectedPaths = [
      "/api/group",
      "/api/application",
    ];

    const isProtected = protectedPaths.some(protectedPath =>
      path === protectedPath ||
      path.startsWith(protectedPath)
    );

    if (path.startsWith("/api") && isProtected) {
      const cookieStore = await cookies();
      const token = cookieStore.get("token")
      if (!token) throw new UnauthorizedError();

      const payload = jwt.verify(
        token.value,
        process.env.SECRET_KEY || ""
      ) as { id: number };

      const user = await prisma.user.findUnique({
        where: {
          id: payload.id,
        },
      });
      if (!user) throw new UnauthorizedError();

      const newHeader = new Headers(req.headers);
      newHeader.set("x-user-id", (user.id).toString());
      const response = NextResponse.next({
        headers: newHeader,
      });

      return response;
    }
  } catch (err) {
    const { message, status } = errorHandler(err);
    return NextResponse.json({ message }, { status });
  }
}
