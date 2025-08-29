import { Router } from "express";
import { BookService } from "../services/book/book.service";
import { BookController } from "../controllers/book/book.controller";

const bookRouter = Router();

const bookService = new BookService()
const bookController = new BookController(bookService);

bookRouter.post('/', bookController.createBook.bind(bookController));
bookRouter.post('/:id/checkout' , bookController.checkoutBook.bind(bookController));
bookRouter.get('/', bookController.getBooks.bind(bookController));

export default bookRouter;
