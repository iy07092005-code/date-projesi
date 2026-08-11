import { promises as fs } from "fs";
import path from "path";
import { put, head } from "@vercel/blob";

export type DateResponse = {
  id: string;
  to: string | null;
  date: string;
  time: string;
  activity: string;
  note: string;
  createdAt: string;
};

const BLOB_PATHNAME = "date-responses.json";
const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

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

async function addResponseToFile(entry: DateResponse): Promise<void> {
  const responses = await getResponsesFromFile();
  responses.unshift(entry);
  await fs.writeFile(DATA_FILE, JSON.stringify(responses, null, 2), "utf-8");
}

async function getResponsesFromBlob(): Promise<DateResponse[]> {
  try {
    const blob = await head(BLOB_PATHNAME);
    const res = await fetch(blob.url, { cache: "no-store" });
    if (!res.ok) return [];
    return (await res.json()) as DateResponse[];
  } catch {
    return [];
  }
}

async function addResponseToBlob(entry: DateResponse): Promise<void> {
  const responses = await getResponsesFromBlob();
  responses.unshift(entry);
  await put(BLOB_PATHNAME, JSON.stringify(responses, null, 2), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
    addRandomSuffix: false,
  });
}

export async function getResponses(): Promise<DateResponse[]> {
  return useBlob ? getResponsesFromBlob() : getResponsesFromFile();
}

export async function addResponse(
  entry: Omit<DateResponse, "id" | "createdAt">
): Promise<DateResponse> {
  const newEntry: DateResponse = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  if (useBlob) {
    await addResponseToBlob(newEntry);
  } else {
    await addResponseToFile(newEntry);
  }

  return newEntry;
}
