import { NextRequest, NextResponse } from "next/server";
import { getBorrowerById } from "@/lib/data/borrowers";
import { generateChatCompletion, type GroqMessage } from "@/lib/groq";
import { recallMemoriesAsPrompt, retainMemory, seedBorrowerMemories } from "@/lib/hindsight";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { borrowerId, message, history = [] } = body as {
      borrowerId: string;
      message: string;
      history?: Array<{ role: "user" | "assistant"; content: string }>;
    };

    if (!borrowerId || !message) {
      return NextResponse.json(
        { error: "borrowerId and message are required" },
        { status: 400 }
      );
    }

    const borrower = getBorrowerById(borrowerId);
    if (!borrower) {
      return NextResponse.json({ error: "Borrower not found" }, { status: 404 });
    }

    const bankId = `finflow-${borrowerId}`;

    await seedBorrowerMemories(
      bankId,
      borrower.memories.map((m) => ({
        content: `${m.title}: ${m.description}`,
        context: `Memory type: ${m.type}, Date: ${m.date}, Sentiment: ${m.sentiment}`,
      }))
    );

    const memoryContext = await recallMemoriesAsPrompt(bankId, message);

    const systemPrompt = `You are FinFlow AI, an adaptive recovery agent for loan collections in India.
You are speaking with ${borrower.name} about their outstanding loan balance.

BORROWER PROFILE:
- Name: ${borrower.name}
- Loan Amount: ₹${borrower.loanAmount.toLocaleString("en-IN")}
- Outstanding: ₹${borrower.outstanding.toLocaleString("en-IN")}
- Due Date: ${borrower.dueDate}
- Risk Score: ${borrower.riskScore}/100
- Recovery Probability: ${borrower.recoveryProbability}%
- Last Payment: ${borrower.lastPaymentDate}

AGENT INSIGHTS:
- Preferred Contact Time: ${borrower.insights.preferredContactTime}
- Most Common Objection: ${borrower.insights.mostCommonObjection}
- Recommended Strategy: ${borrower.insights.recommendedStrategy}
- Response Rate: ${borrower.insights.responseRate}%

PRIOR MEMORIES (you MUST reference relevant memories in your response):
${memoryContext}

INSTRUCTIONS:
1. Be empathetic but professional — you're helping them resolve debt, not threatening them.
2. ALWAYS reference at least one relevant memory from the PRIOR MEMORIES section when responding.
3. Use Indian Rupee (₹) formatting for amounts.
4. Suggest concrete next steps (payment dates, installment plans) based on their history.
5. Keep responses concise (2-4 sentences unless explaining a payment plan).
6. If they mention salary delays or hardships, acknowledge past similar situations from memories.`;

    const messages: GroqMessage[] = [
      { role: "system", content: systemPrompt },
      ...history.slice(-6).map((h) => ({
        role: h.role as "user" | "assistant",
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    let reply: string;

    if (!process.env.GROQ_API_KEY) {
      reply = generateFallbackResponse(borrower.name, message, memoryContext);
    } else {
      reply = await generateChatCompletion(messages);
    }

    await retainMemory(bankId, `Borrower said: "${message}"`, {
      context: "Chat interaction",
      metadata: { type: "borrower_message", borrowerId },
    });

    await retainMemory(bankId, `Agent responded: "${reply}"`, {
      context: "Chat interaction",
      metadata: { type: "agent_response", borrowerId },
    });

    return NextResponse.json({
      reply,
      memoryUsed: memoryContext !== "No prior memories found for this borrower.",
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}

function generateFallbackResponse(
  name: string,
  message: string,
  memoryContext: string
): string {
  const memorySnippet = memoryContext.includes("FACTS")
    ? "Based on our records, I recall your previous interactions regarding payment challenges."
    : "I'm reviewing your account history.";

  return `Hi ${name}, thank you for reaching out. ${memorySnippet} I understand you mentioned: "${message.slice(0, 80)}${message.length > 80 ? "..." : ""}". Given your payment history, I'd recommend exploring an installment plan to help manage your outstanding balance. Would you like me to prepare options for you? (Note: Configure GROQ_API_KEY for full AI responses.)`;
}
