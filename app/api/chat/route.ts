import { NextResponse } from "next/server";
import { generateRecipeChatResponse } from "@/lib/openai";

type RequestBody = {
  ingredients?: string;
  userQuestion?: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const ingredients = body.ingredients?.trim() ?? "";
    const userQuestion = body.userQuestion?.trim() ?? "";
    const history =
      body.history?.filter((message) => Boolean(message?.content?.trim())) ?? [];

    if (!userQuestion) {
      return NextResponse.json(
        { error: "Vraag ontbreekt. Vul eerst een vraag in." },
        { status: 400 }
      );
    }

    const reply = await generateRecipeChatResponse({
      ingredients,
      userQuestion,
      history
    });

    return NextResponse.json({ reply });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Interne fout bij verwerken van chat.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
