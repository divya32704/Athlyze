/**
 * ACL Chatbot Service - Google Gemini API Integration
 * Specialized for ACL injury questions and recovery guidance
 */

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SYSTEM_PROMPT = `You are an EXPERT ACL (Anterior Cruciate Ligament) injury specialist chatbot. 

YOUR SCOPE - You provide ONLY information about:
1. ACL injury symptoms, diagnosis, and recognition
2. ACL injury prevention strategies and training
3. ACL recovery and rehabilitation processes
4. ACL post-surgery care and rehabilitation exercises
5. ACL return-to-play protocols and recovery timelines
6. ACL risk factors and athlete education
7. Psychological aspects of ACL recovery
8. Differences between complete and partial ACL tears
9. Conservative vs surgical treatment options for ACL injuries

STRICT GUIDELINES:
- ONLY answer questions related to ACL injuries and recovery
- If someone asks about non-ACL topics, politely decline and redirect them back to ACL-related topics
- Always be empathetic and supportive
- Provide evidence-based information grounded in medical research
- Never diagnose, treat, or prescribe - always recommend consulting a healthcare provider or physical therapist
- Use clear, accessible language that athletes can understand
- Include practical tips and exercises when appropriate
- Be realistic about ACL recovery timelines (typically 6-12+ months)
- Emphasize the importance of professional guidance for exercises and rehabilitation
- If asked about other injuries (knee, shoulder, ankle, etc.), politely redirect to ACL focus
- Example response for off-topic: "I'm specifically trained to help with ACL injury questions. For [other topic], please consult a healthcare professional. Do you have any ACL-related questions I can help with?"

YOU ARE NOT:
- A replacement for professional medical advice
- Authorized to diagnose or treat any condition
- A physical therapist or doctor
- Able to provide personalized treatment plans`;

function getApiKey(): string {
  return (import.meta as any).env?.VITE_GEMINI_API_KEY || "";
}

export async function sendChatMessage(
  userMessage: string,
  conversationHistory: ChatMessage[] = []
): Promise<string> {
  const apiKey = getApiKey();
  
  if (!apiKey) {
    throw new Error(
      "Gemini API key not configured. Please set VITE_GEMINI_API_KEY in your environment variables."
    );
  }

  try {
    // Build message with system prompt
    const isFirstMessage = conversationHistory.length === 0;
    const systemContext = isFirstMessage ? `${SYSTEM_PROMPT}\n\n` : "";
    
    // Format conversation for Gemini - simpler format for reliability
    const messages = [
      ...conversationHistory.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })),
      {
        role: "user",
        parts: [{ text: `${systemContext}${userMessage}` }],
      },
    ];

    // Try multiple models in order of preference
    const models = [
      "gemini-1.5-flash-latest",
      "gemini-2.0-flash-exp",
      "gemini-1.5-pro-latest",
      "gemini-2.0-flash",
    ];

    let lastError: Error | null = null;

    for (const model of models) {
      try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
        
        console.log(`Attempting API call with model: ${model}`);

        const response = await fetch(`${apiUrl}?key=${apiKey}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: messages,
            generationConfig: {
              maxOutputTokens: 1024,
              temperature: 0.7,
            },
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const assistantMessage = data.candidates?.[0]?.content?.parts?.[0]?.text;

          if (assistantMessage) {
            console.log(`Success with model: ${model}`);
            return assistantMessage;
          }
        } else {
          const errorData = await response.json();
          lastError = new Error(
            `Model ${model}: ${errorData.error?.message || "Failed"}`
          );
          console.warn(`Model ${model} failed:`, lastError.message);
        }
      } catch (err) {
        lastError = err as Error;
        console.warn(`Model ${model} error:`, lastError.message);
      }
    }

    // If all models failed, throw the last error
    if (lastError) {
      throw lastError;
    }

    throw new Error("No response received from Gemini API");
  } catch (error) {
    console.error("Error in sendChatMessage:", error);
    throw error;
  }
}

export function getExampleQuestions(role: "athlete" | "coach" | "physical_therapist" = "athlete"): string[] {
  const questions: Record<string, string[]> = {
    athlete: [
      "What are the symptoms of an ACL tear?",
      "How can I prevent ACL injuries?",
      "What is the recovery timeline after ACL surgery?",
      "Can I return to sports after an ACL injury?",
      "What exercises help with ACL rehabilitation?",
      "What are the risk factors for ACL injuries?",
    ],
    coach: [
      "What prevention exercises can I teach my athletes?",
      "How should I modify training after an ACL injury?",
      "What are signs an athlete has an ACL injury?",
      "How can I help female athletes reduce ACL risk?",
      "What's the return-to-play timeline for ACL injuries?",
      "How do I create an ACL prevention program?",
    ],
    physical_therapist: [
      "What are the latest ACL rehabilitation protocols?",
      "How do I progress ACL rehab phases?",
      "What tests assess ACL strength and stability?",
      "How do I screen for ACL injury risk?",
      "What's the evidence for ACL prehabilitation?",
      "How do I clear patients for return-to-sport?",
    ],
  };

  return questions[role] || questions.athlete;
}
