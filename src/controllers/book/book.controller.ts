import { Request, Response, NextFunction } from "express";
import { IBookService } from "../../services/book/book.interface.service";
import { successResponse } from "../../utils/response.util";
import { StatusCodes } from "http-status-codes";
import { IBookController } from "./book.interface.controller";
import { SUCCESS_RESPONSES } from "../../contants/success-response.constants";

export class BookController implements IBookController {
  constructor(private _bookService: IBookService) {}

  async createBook(req: Request, res: Response, next: NextFunction) {
    try {
      const book = await this._bookService.createBook(req.body);
      successResponse(
        res,
        StatusCodes.CREATED,
        SUCCESS_RESPONSES.BOOK_CREATED,
        {
          book,
        }
      );
    } catch (error) {
      next(error);
    }
  }

  async getBooks(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        genre,
        author,
        minYear,
        available,
        limit = 10,
        offset = 0,
      } = req.query;
      const books = await this._bookService.getBooks(
        { genre, author, minYear, available },
        Number(limit),
        Number(offset)
      );
      successResponse(res, StatusCodes.OK, SUCCESS_RESPONSES.BOOKS_FETCHED, {
        books,
      });
    } catch (error) {
      next(error);
    }
  }

  async checkoutBook(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const book = await this._bookService.checkoutBook(id);
      successResponse(res, StatusCodes.OK, SUCCESS_RESPONSES.BOOK_CHECKED_OUT, {
        book,
      });
    } catch (error) {
      next(error);
    }
  }
}
