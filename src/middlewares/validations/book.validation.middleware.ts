import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { errorResponse } from "../../utils/response.util";
import { ERROR_RESPONSES } from "../../contants/error-response.constant";

export const validateBookCreation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { title, author, publishedYear, genre, stock } = req.body;

  if (!title) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.TITLE_REQUIRED
    );
  }

  if (!author) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.AUTHOR_REQUIRED
    );
  }
  if (!genre) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.GENRE_REQUIRED
    );
  }

  if (publishedYear !== undefined) {
    const currentYear = new Date().getFullYear();
    if (
      isNaN(Number(publishedYear)) ||
      publishedYear < 0 ||
      publishedYear > currentYear
    ) {
      return errorResponse(
        res,
        StatusCodes.BAD_REQUEST,
        ERROR_RESPONSES.INVALID_YEAR
      );
    }
  }

  if (stock === undefined) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.STOCK_REQUIRED
    );
  }

  if (isNaN(Number(stock)) || stock < 0) {
    return errorResponse(
      res,
      StatusCodes.BAD_REQUEST,
      ERROR_RESPONSES.INVALID_STOCK
    );
  }

  return next();
};
