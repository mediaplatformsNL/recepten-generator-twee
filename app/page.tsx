"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { SUPABASE_URL } from "@/lib/projectConfig";

type UIMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const welcomeMessage: UIMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hoi! Ik help je met recepten op basis van wat je in huis hebt. Vul je ingrediënten in en stel je vraag."
};

export default function HomePage() {
  const [ingredients, setIngredients] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<UIMessage[]>([welcomeMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const conversationForApi = useMemo(
    () =>
      messages
        .filter((message) => message.id !== "welcome")
        .map((message) => ({ role: message.role, content: message.content })),
    [messages]
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) {
      return;
    }

    setError(null);

    const userMessage: UIMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmedQuestion
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients,
          userQuestion: trimmedQuestion,
          history: [...conversationForApi, { role: "user", content: trimmedQuestion }]
        })
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || "Onbekende fout bij het ophalen van AI-antwoord.");
      }

      const payload = (await response.json()) as { reply: string };
      const assistantMessage: UIMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: payload.reply
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "Er ging iets mis tijdens het chatten met de AI.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="chat-wrapper">
        <header className="chat-header">
          <h1>AI Recepten Chat</h1>
          <p>Supabase project: {SUPABASE_URL}</p>
        </header>

        <div className="chat-log">
          {messages.map((message) => (
            <article key={message.id} className={`message ${message.role}`}>
              {message.content}
            </article>
          ))}

          {isLoading && <div className="typing">AI is aan het nadenken...</div>}
          <div ref={endOfMessagesRef} />
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          {error && <div className="error">{error}</div>}

          <textarea
            rows={3}
            value={ingredients}
            onChange={(event) => setIngredients(event.target.value)}
            placeholder="Ingrediënten (bijv. tomaat, ui, knoflook, pasta)"
          />

          <div className="form-row">
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Typ je vraag aan de AI..."
            />
            <button type="submit" disabled={isLoading || !question.trim()}>
              {isLoading ? "Verzenden..." : "Verstuur"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
