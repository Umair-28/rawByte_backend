import express from "express";
import claudeRouter from "./claudeRoute.js";

const router = express.Router();

router.use(claudeRouter);

export default router;
