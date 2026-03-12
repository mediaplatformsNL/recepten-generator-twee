type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type GenerateRecipeChatResponseInput = {
  ingredients: string;
  userQuestion: string;
  history: ChatMessage[];
};

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const OPENAI_API_URL = "https://api.openai.com/v1/responses";
const OPENAI_MODEL = "gpt-4.1-mini";

function toOpenAIInput(
  ingredients: string,
  userQuestion: string,
  history: ChatMessage[]
) {
  const historyText = history
    .map((message) => `${message.role === "user" ? "Gebruiker" : "AI"}: ${message.content}`)
    .join("\n");

  return [
    {
      role: "system",
      content:
        "Je bent een behulpzame recepten-assistent. Geef praktische, veilige en duidelijke antwoorden in het Nederlands."
    },
    {
      role: "user",
      content: [
        `Ingrediënten: ${ingredients || "Geen ingrediënten opgegeven."}`,
        historyText ? `Eerdere chat:\n${historyText}` : "Eerdere chat: (geen)",
        `Vraag: ${userQuestion}`
      ].join("\n\n")
    }
  ];
}

export async function generateRecipeChatResponse(
  input: GenerateRecipeChatResponseInput
): Promise<string> {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY ontbreekt in de serveromgeving.");
  }

  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      input: toOpenAIInput(input.ingredients, input.userQuestion, input.history)
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI request mislukt (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as {
    output_text?: string;
    output?: Array<{
      content?: Array<{
        type?: string;
        text?: string;
      }>;
    }>;
  };

  const outputFromItems = data.output
    ?.flatMap((item) => item.content ?? [])
    .filter((content) => content.type === "output_text")
    .map((content) => content.text ?? "")
    .join("\n")
    .trim();

  const text = data.output_text?.trim() || outputFromItems;

  if (!text) {
    throw new Error("OpenAI gaf geen tekstantwoord terug.");
  }

  return text;
}

export type { ChatMessage };
