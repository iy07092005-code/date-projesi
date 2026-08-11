import { promises as fs } from "fs";
import path from "path";
import { Redis } from "@upstash/redis";

export type DateResponse = {
  id: string;
  to: string | null;
  date: string;
  time: string;
  activity: string;
  note: string;
  createdAt: string;
};

const REDIS_KEY = "date-responses";

const redis =
  process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN
    ? new Redis({
        url: process.env.KV_REST_API_URL,
        token: process.env.KV_REST_API_TOKEN,
      })
    : process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
      ? new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN,
        })
      : null;

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "responses.json");

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

async function getResponsesFromFile(): Promise<DateResponse[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw) as DateResponse[];
  } catch {
    return [];
  }
}

async function addResponseToFile(
  entry: DateResponse
): Promise<void> {
  const responses = await getResponsesFromFile();
  responses.unshift(entry);
  await fs.writeFile(DATA_FILE, JSON.stringify(responses, null, 2), "utf-8");
}

export async function getResponses(): Promise<DateResponse[]> {
  if (redis) {
    const responses = await redis.get<DateResponse[]>(REDIS_KEY);
    return responses ?? [];
  }
  return getResponsesFromFile();
}

export async function addResponse(
  entry: Omit<DateResponse, "id" | "createdAt">
): Promise<DateResponse> {
  const newEntry: DateResponse = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  if (redis) {
    const responses = (await redis.get<DateResponse[]>(REDIS_KEY)) ?? [];
    responses.unshift(newEntry);
    await redis.set(REDIS_KEY, responses);
    return newEntry;
  }

  await addResponseToFile(newEntry);
  return newEntry;
}
