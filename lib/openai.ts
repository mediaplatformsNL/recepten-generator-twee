import OpenAI from "openai";

export type ChatRole = "system" | "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatSessionOptions {
  systemPrompt?: string;
  model?: string;
  temperature?: number;
  maxCompletionTokens?: number;
}

export interface ChatSession {
  sendPrompt(prompt: string): Promise<string>;
  getMessages(): ChatMessage[];
}

const DEFAULT_MODEL = "gpt-5";
let openAIClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY ontbreekt in de environment.");
  }

  if (!openAIClient) {
    openAIClient = new OpenAI({ apiKey });
  }

  return openAIClient;
}

function toReadableError(error: unknown): Error {
  if (error instanceof OpenAI.APIError) {
    return new Error(
      `OpenAI API fout (${error.status ?? "onbekend"}): ${error.message}`,
    );
  }

  if (error instanceof Error) {
    return new Error(`OpenAI request mislukt: ${error.message}`);
  }

  return new Error("OpenAI request mislukt door een onbekende fout.");
}

export function createChatSession(options: ChatSessionOptions = {}): ChatSession {
  const messages: ChatMessage[] = [];

  if (options.systemPrompt?.trim()) {
    messages.push({ role: "system", content: options.systemPrompt.trim() });
  }

  return {
    async sendPrompt(prompt: string): Promise<string> {
      const trimmedPrompt = prompt.trim();
      if (!trimmedPrompt) {
        throw new Error("Prompt mag niet leeg zijn.");
      }

      const requestMessages: ChatMessage[] = [
        ...messages,
        { role: "user", content: trimmedPrompt },
      ];

      try {
        const completion = await getOpenAIClient().chat.completions.create({
          model: options.model ?? DEFAULT_MODEL,
          messages: requestMessages,
          ...(typeof options.temperature === "number"
            ? { temperature: options.temperature }
            : {}),
          ...(typeof options.maxCompletionTokens === "number"
            ? { max_completion_tokens: options.maxCompletionTokens }
            : {}),
        });

        const assistantReply = completion.choices?.[0]?.message?.content;
        if (typeof assistantReply !== "string" || !assistantReply.trim()) {
          throw new Error("Lege of ongeldige assistant response ontvangen.");
        }

        messages.push(
          { role: "user", content: trimmedPrompt },
          { role: "assistant", content: assistantReply },
        );

        return assistantReply;
      } catch (error) {
        throw toReadableError(error);
      }
    },

    getMessages(): ChatMessage[] {
      return [...messages];
    },
  };
}
