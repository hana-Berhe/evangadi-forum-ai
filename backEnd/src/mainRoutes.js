import express from "express";
import { authRouter } from "./api/auth/routes/auth.routes.js";

import { answerRouter } from "./api/answer/routes/answer.routes.js";
import { questionRouter } from "./api/question/routes/question.routes.js";
import { ragRouter } from "./api/rag/routes/rag.routes.js";
import { chatRouter } from "./api/chat/routes/chat.routes.js";
import { roomRouter } from "./api/room/routes/room.routes.js";
import { profileRouter } from "./api/profile/routes/profile.routes.js";
import { tagRouter } from "./api/tag/routes/tag.routes.js";
import { createHealthRouter } from "./api/health/health.js";
import { safeExecute } from "../schema/db.config.js";

export const mainRouter = express.Router();

// Used by uptime monitors and by people checking a deploy. No auth, no secrets.
mainRouter.use(
  "/health",
  createHealthRouter({ checkDatabase: () => safeExecute("SELECT 1", []) }),
);

mainRouter.use("/auth", authRouter);
mainRouter.use("/questions", questionRouter);
mainRouter.use("/answers", answerRouter);
mainRouter.use("/rag", ragRouter);
mainRouter.use("/chat", chatRouter);
mainRouter.use("/rooms", roomRouter);
mainRouter.use("/users", profileRouter);
mainRouter.use("/tags", tagRouter);
