import { Router } from "express";
import requireAuth from "../middlewares/requireAuth.js";
import { castVote } from "../controllers/vote.controller.js";

const router = Router();

router.post("/", requireAuth, castVote);

export default router;
