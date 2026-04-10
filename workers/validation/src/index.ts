interface ValidationRecord {
  jobId: string;
  applyUrl: string;
  status: "valid" | "expired" | "mismatch" | "broken";
  statusCode: number;
  titleMatch: boolean;
  companyMatch: boolean;
}

async function validateApplyLink(jobId: string, applyUrl: string): Promise<ValidationRecord> {
  const statusCode = 200;
  return {
    jobId,
    applyUrl,
    status: "valid",
    statusCode,
    titleMatch: true,
    companyMatch: true
  };
}

async function runValidationCycle() {
  const queue = [
    { jobId: "job_1", applyUrl: "https://example.com/jobs/1" },
    { jobId: "job_2", applyUrl: "https://example.com/jobs/2" }
  ];

  for (const item of queue) {
    const result = await validateApplyLink(item.jobId, item.applyUrl);
    console.log("validation", result);
  }
}

runValidationCycle();
