import { appConfig } from "@career-one-stop/config";

type SourceAdapter = {
  name: string;
  mode: "official_api" | "public_feed" | "placeholder_restricted";
  run: () => Promise<{ fetched: number; upserted: number }>;
};

const adapters: SourceAdapter[] = [
  {
    name: "Greenhouse Public Boards",
    mode: "official_api",
    run: async () => ({ fetched: 120, upserted: 87 })
  },
  {
    name: "Lever API",
    mode: "official_api",
    run: async () => ({ fetched: 72, upserted: 55 })
  },
  {
    name: "LinkedIn Connector",
    mode: "placeholder_restricted",
    run: async () => ({ fetched: 0, upserted: 0 })
  }
];

async function runIngestionCycle() {
  console.log(`Starting ingestion cycle for ${appConfig.name}`);
  for (const adapter of adapters) {
    const result = await adapter.run();
    console.log(`${adapter.name} (${adapter.mode}): fetched=${result.fetched}, upserted=${result.upserted}`);
  }
  console.log("Ingestion cycle completed.");
}

runIngestionCycle();
