import { Router } from "express";
import {
    createNewUser,
    findUserByEmail,
    findUserByPK,
    updateUser,
} from "./user.service.js";
const router = Router();

router.post("/users/signup", createNewUser);

router.put("/users/:id", updateUser);

router.get("/users/by-email", findUserByEmail);

router.get("/users/:id", findUserByPK);

export default router;
