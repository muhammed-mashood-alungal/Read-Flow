import { StatusCodes } from "http-status-codes";
import { Book } from "../../models/book.model";
import { IBook } from "../../types/book.types";
import { createHttpsError } from "../../utils/http-error.util";
import { ERROR_RESPONSES } from "../../contants/error-response.constant";
import { IBookService } from "./book.interface.service";

export class BookService implements IBookService {
  async createBook(data: Partial<IBook>): Promise<IBook> {
    return await Book.create(data);
  }

  async getBooks(
    filters: any,
    limit: number,
    offset: number
  ): Promise<IBook[]> {
    const query: any = {};

    if (filters.genre) query.genre = filters.genre;
    if (filters.author) query.author = filters.author;
    if (filters.minYear)
      query.publishedYear = { $gte: Number(filters.minYear) };
    if (filters.available === "true") query.stock = { $gt: 0 };

    return await Book.find(query).skip(offset).limit(limit);
  }

  async checkoutBook(bookId: string): Promise<IBook> {
    const book = await Book.findById(bookId);
    if (!book) {
      throw createHttpsError(
        StatusCodes.NOT_FOUND,
        ERROR_RESPONSES.BOOK_NOT_FOUND
      );
    }
    if (book.stock <= 0) {
      throw createHttpsError(
        StatusCodes.BAD_REQUEST,
        ERROR_RESPONSES.BOOK_OUT_OF_STOCK
      );
    }
    book.stock -= 1;
    await book.save();
    return book;
  }
}
