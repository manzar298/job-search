import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { jobs } from "../lib/data.js";
import { evaluateCandidateFit } from "../services/ai.service.js";

export const jobsRouter = Router();

jobsRouter.get("/", (_req: Request, res: Response) => {
  res.json({ data: jobs, total: jobs.length });
});

jobsRouter.get("/:id", (req: Request, res: Response) => {
  const job = jobs.find((item) => item.id === req.params.id);
  if (!job) return res.status(404).json({ error: "Job not found" });
  return res.json({ data: job });
});

jobsRouter.post("/:id/match", async (req: Request, res: Response) => {
  const schema = z.object({ resumeText: z.string().min(30) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }

  const job = jobs.find((item) => item.id === req.params.id);
  if (!job) return res.status(404).json({ error: "Job not found" });

  const result = await evaluateCandidateFit(parsed.data.resumeText, job.description, job.skills);
  return res.json({
    data: {
      jobId: job.id,
      fitScore: result.score,
      explanation: result.explanation,
      skillGaps: result.gaps
    }
  });
});
