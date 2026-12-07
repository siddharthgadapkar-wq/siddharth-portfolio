
export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message?.trim()) {
      return Response.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen2.5:3b",
        stream: false,
        messages: [
          {
            role: "system",
            content:
              "You are Siddharth Gadapkar's portfolio assistant. Answer questions about his portfolio, skills, projects and education. He is a B.Tech AI and Machine Learning fresher. His projects include TRACE AI, Customer Churn Prediction and E-Commerce Sales Dashboard. Be friendly, concise and honest. If you don't know something, say so."
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    if (!response.ok) {
      return Response.json(
        { error: "AI service is unavailable" },
        { status: 502 }
      );
    }

    const data = await response.json();

    return Response.json({
      reply: data.message.content,
    });

  } catch (error) {
    return Response.json(
      { error: "Could not connect to Ollama. Make sure Ollama is running." },
      { status: 500 }
    );
  }
}
