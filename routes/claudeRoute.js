import express from "express";
import { genreateRandomInfo } from "../controllers/index.js";

const router = express.Router();

router.route("/claude/topic").get(genreateRandomInfo.generateRandomTopic);

export default router;
