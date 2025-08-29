import { NextFunction, Request, Response } from "express";
import { createHttpsError } from "../utils/http-error.util";
import { StatusCodes } from "http-status-codes";
import { ERROR_RESPONSES } from "../contants/error-response.constant";

export const routeNotFound = (
  _req: Request,
  _res: Response,
  next: NextFunction
) => {
  next(createHttpsError(StatusCodes.NOT_FOUND, ERROR_RESPONSES.NOT_FOUND));
};
