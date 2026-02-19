import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";

import authRoutes from "./http/routes/auth.routes.js";
import voteRoutes from "./http/routes/vote.routes.js";
import candidateRoutes from "./http/routes/candidate.routes.js";
import env from "./env.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    cors({
        origin: env.CORS_ORIGIN
    })
);

const httpServer = createServer(app);

export const io = new Server(httpServer, {
    cors: {
        origin: env.CORS_ORIGIN
    }
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
});

app.use("/api/auth", authRoutes);
app.use("/api/vote", voteRoutes);
app.use("/api/candidates", candidateRoutes);

const PORT = env.PORT || 4444;

httpServer.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
