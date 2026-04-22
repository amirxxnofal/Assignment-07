import { Router } from "express";
import {
    createMultiComments,
    findOrCreateComment,
    get3MostRecentComments,
    getCommentByPK,
    getCommentsWithSpecificWord,
    updateContentById,
} from "./comment.service.js";

const router = Router();

router.post("/comments", createMultiComments);

router.patch("/comments/:commentId", updateContentById);

router.post("/comments/find-or-create", findOrCreateComment);

router.get("/comments/search", getCommentsWithSpecificWord);

router.get("/comments/newest/:postId", get3MostRecentComments);

router.get("/comments/details/:id", getCommentByPK);


export default router;
