import cors from "cors";
import express, { type Request, type Response } from "express";
import { appConfig } from "@career-one-stop/config";
import { jobsRouter } from "./routes/jobs.routes.js";
import { adminRouter } from "./routes/admin.routes.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: appConfig.name, time: new Date().toISOString() });
});

app.use("/api/jobs", jobsRouter);
app.use("/api/admin", adminRouter);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`API listening on ${port}`);
});
