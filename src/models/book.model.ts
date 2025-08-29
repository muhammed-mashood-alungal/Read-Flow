import { Schema, model, Document } from "mongoose";
import { IBook } from "../types/book.types";

export interface BookDocument extends Document, IBook {}

const bookSchema = new Schema<BookDocument>(
  {
    title: { type: String, required: true  , index : true},
    author: { type: String, required: true },
    publishedYear: { type: Number },
    genre: { type: String },
    stock: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export const Book = model<BookDocument>("Book", bookSchema);
