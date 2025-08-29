import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { errorResponse } from "../../utils/response.util";
import { ERROR_RESPONSES } from "../../contants/error-response.constant";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateSignup = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { username, email, password } = req.body;

  if (!username) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.USERNAME_REQUIRED
    );
  }
  if (username.length < 3) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.USERNAME_REQUIRED_MIN_3
    );
  }

  if (!email) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.EMAIL_REQUIRED
    );
  }
  if (!emailRegex.test(email)) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.EMAIL_INVALID
    );
  }

  if (!password) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.PASSWORD_REQUIRED
    );
  }
  if (password.length < 6) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.PASSWORD_REQUIRED_MIN_6
    );
  }

  return next();
};

export const validateSignin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body;

  if (!email) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.EMAIL_REQUIRED
    );
  }
  if (!password) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.PASSWORD_REQUIRED
    );
  }

  return next();
};
