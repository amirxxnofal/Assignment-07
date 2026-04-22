import { Router } from "express";
import {
    createNewPost,
    deletePost,
    getAllPostsAndCountComment,
    getAllPostswithUserAndComments,
} from "./post.service.js";
const router = Router();

router.post("/posts", createNewPost);

router.delete("/posts/:postId", deletePost);

router.get("/posts/details", getAllPostswithUserAndComments);

router.get("/posts/comment-count", getAllPostsAndCountComment);

export default router;
