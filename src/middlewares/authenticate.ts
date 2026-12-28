import type { RequestHandler } from "express"
import httpStatus from "http-status"

import { getActiveUser } from "../modules/auth/auth.active-user.js"
import { authUtils } from "../modules/auth/auth.utils.js"
import { AppError } from "../utils/app-error.js"

export const authenticate: RequestHandler = async (req, _res, next) => {
  const token: unknown = req.cookies?.["accessToken"]

  if (typeof token !== "string" || token === "") {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication required")
  }

  const { userId } = authUtils.verifyAccessToken(token)

  req.user = await getActiveUser(userId)

  next()
}
