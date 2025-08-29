import { IBook } from "../../types/book.types";

export interface IBookService {
  createBook(data: Partial<IBook>): Promise<IBook>;
  getBooks(
    filters: any,
    limit: number,
    offset: number
  ): Promise<IBook[]>;
  checkoutBook(bookId: string): Promise<IBook>;
}
