import httpStatus from "http-status"

import { prisma } from "../../lib/prisma.js"
import { AppError } from "../../utils/app-error.js"

// The user behind a verified token, who may have been deleted or banned since it was issued
export const getActiveUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    omit: { password: true },
  })

  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Account not found, please log in again")
  }

  if (user.isBanned) {
    throw new AppError(httpStatus.FORBIDDEN, "Your account has been banned")
  }

  return user
}
