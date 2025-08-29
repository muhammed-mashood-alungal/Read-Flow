import express from "express";
import { env } from "./configs/env.config";
import connectDB from "./configs/db.config";
import authRouter from "./routers/auth.router";
import bookRouter from "./routers/book.router";

const app = express();

connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/books", bookRouter);

app.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`);
});
