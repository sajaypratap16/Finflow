import {
  HindsightClient,
  recallResponseToPromptString,
  type RecallResponse,
} from "@vectorize-io/hindsight-client";

export interface StoredMemory {
  id: string;
  content: string;
  context?: string;
  timestamp: string;
  metadata?: Record<string, string>;
}

const serverMemoryStore = new Map<string, StoredMemory[]>();

function getHindsightUrl(): string | undefined {
  return process.env.HINDSIGHT_API_URL;
}

function createHindsightClient(): HindsightClient | null {
  const baseUrl = getHindsightUrl();
  if (!baseUrl) return null;
  return new HindsightClient({ baseUrl });
}

function generateId(): string {
  return `mem_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function getLocalMemories(bankId: string): StoredMemory[] {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(`hindsight_${bankId}`);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
  return serverMemoryStore.get(bankId) ?? [];
}

function saveLocalMemories(bankId: string, memories: StoredMemory[]): void {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(`hindsight_${bankId}`, JSON.stringify(memories));
    } catch {
      // ignore storage errors
    }
  } else {
    serverMemoryStore.set(bankId, memories);
  }
}

function localRecall(bankId: string, query: string, limit = 10): RecallResponse {
  const memories = getLocalMemories(bankId);
  const queryLower = query.toLowerCase();
  const words = queryLower.split(/\s+/).filter(Boolean);

  const scored = memories.map((mem) => {
    const text = `${mem.content} ${mem.context ?? ""}`.toLowerCase();
    const score = words.reduce((acc, word) => (text.includes(word) ? acc + 1 : acc), 0);
    return { mem, score: score || (memories.indexOf(mem) === 0 ? 1 : 0) };
  });

  scored.sort((a, b) => b.score - a.score);

  return {
    results: scored.slice(0, limit).map(({ mem }) => ({
      id: mem.id,
      text: mem.content,
      context: mem.context,
      mentioned_at: mem.timestamp,
    })),
  };
}

export async function retainMemory(
  bankId: string,
  content: string,
  options?: { context?: string; metadata?: Record<string, string> }
): Promise<void> {
  const client = createHindsightClient();

  if (client) {
    try {
      await client.retain(bankId, content, {
        context: options?.context,
        metadata: options?.metadata,
        timestamp: new Date(),
      });
      return;
    } catch (error) {
      console.warn("Hindsight retain failed, falling back to local storage:", error);
    }
  }

  const memories = getLocalMemories(bankId);
  memories.unshift({
    id: generateId(),
    content,
    context: options?.context,
    timestamp: new Date().toISOString(),
    metadata: options?.metadata,
  });
  saveLocalMemories(bankId, memories.slice(0, 100));
}

export async function recallMemories(
  bankId: string,
  query: string,
  options?: { limit?: number }
): Promise<RecallResponse> {
  const client = createHindsightClient();

  if (client) {
    try {
      return await client.recall(bankId, query, { budget: "mid" });
    } catch (error) {
      console.warn("Hindsight recall failed, falling back to local storage:", error);
    }
  }

  return localRecall(bankId, query, options?.limit);
}

export async function recallMemoriesAsPrompt(
  bankId: string,
  query: string
): Promise<string> {
  const response = await recallMemories(bankId, query);
  if (!response.results?.length) {
    return "No prior memories found for this borrower.";
  }
  return recallResponseToPromptString(response);
}

export async function seedBorrowerMemories(
  bankId: string,
  seedMemories: Array<{ content: string; context?: string }>
): Promise<void> {
  const existing = getLocalMemories(bankId);
  if (existing.length > 0) return;

  for (const mem of seedMemories) {
    await retainMemory(bankId, mem.content, { context: mem.context });
  }
}

export function isUsingHindsightApi(): boolean {
  return Boolean(getHindsightUrl());
}

export function getMemoryCount(bankId: string): number {
  return getLocalMemories(bankId).length;
}
