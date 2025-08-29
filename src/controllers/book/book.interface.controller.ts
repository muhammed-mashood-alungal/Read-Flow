import { NextFunction, Request, Response } from "express";

export interface IBookController {
    createBook(req: Request, res: Response, next: NextFunction): Promise<void>;
    getBooks(req: Request, res: Response, next: NextFunction): Promise<void>;
    checkoutBook(req: Request, res: Response, next: NextFunction): Promise<void>;
}