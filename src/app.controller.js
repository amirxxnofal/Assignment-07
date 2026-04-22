import express from "express";
import { connectToDatabase, syncDatabase } from "./database/connection.js";
import userRouter from "./module/users/user.controller.js";
import postRouter from "./module/posts/post.controller.js";
import commentRouter from "./module/comments/comment.controller.js";
import "./database/associations.js";
import { env } from "../config/env.service.js";

export const bootstrap = async () => {
    const app = express();
    app.use(express.json());

    await connectToDatabase();
    await syncDatabase();

    app.use(userRouter);
    app.use(postRouter);
    app.use(commentRouter);

    app.listen(env.port, () => {
        console.log("Server is running on port " + env.port);
    });
};
