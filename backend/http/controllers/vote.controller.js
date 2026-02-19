import { PrismaClient } from "@prisma/client";
import { io } from "../../app.js";

const prisma = new PrismaClient();

export async function castVote(req, res) {
    const userId = req.user.id;
    const { candidateId } = req.body;

    if (!candidateId) {
        return res.status(400).json({ error: "Candidate ID required" });
    }

    try {
        await prisma.$transaction(async (tx) => {
            await tx.vote.create({
                data: {
                    userId,
                    candidateId
                }
            });
        });

        const updatedResults = await prisma.candidate.findMany({
            include: {
                _count: {
                    select: { votes: true }
                }
            }
        });

        io.emit("voteUpdated", updatedResults);

        return res.status(200).json({ message: "Vote Casted Successfully" });

    } catch (error) {
        return res.status(400).json({
            error: "You have already voted or invalid candidate"
        });
    }
}
