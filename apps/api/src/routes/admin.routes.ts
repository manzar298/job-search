import { Router, type Request, type Response } from "express";

export const adminRouter = Router();

adminRouter.get("/health", (_req: Request, res: Response) => {
  res.json({
    sourceHealth: [
      { source: "Greenhouse", successRate: 0.98, lastRun: new Date().toISOString() },
      { source: "Lever", successRate: 0.95, lastRun: new Date().toISOString() }
    ],
    failedCrawls: 2,
    staleJobs: 14,
    validationFailures: 6
  });
});
