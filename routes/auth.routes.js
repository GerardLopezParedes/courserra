import express from "express";
const router = express.Router();
import {login, profile} from "../controllers/auth.controller.js";
import verifyToken from "../middlewares/auth.js";

router.post("/login", login);
router.get("/profile", verifyToken, profile);

export default router;
