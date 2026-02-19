import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function createCandidate(req, res) {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: "Name is required" });
    }

    try {
        const candidate = await prisma.candidate.create({
            data: { name }
        });

        return res.status(201).json(candidate);
    } catch (error) {
        return res.status(500).json({ error: "Failed to create candidate" });
    }
}

export async function getCandidates(req, res) {
    const candidates = await prisma.candidate.findMany({
        include: {
            _count: {
                select: { votes: true }
            }
        }
    });

    return res.json(candidates);
}
