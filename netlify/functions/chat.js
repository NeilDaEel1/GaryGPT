// the model sometimes sends two replies glued together, so keep the first
function clean(text, teaching) {
  const once = (text || "").trim().replace(/^([\s\S]{8,}?)\s*\1$/, "$1");
  return teaching ? once : once.split(/(?<=[a-z0-9][.!?])(?=[A-Z])/)[0];
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    if ((event.body || "").length > 100000) return { statusCode: 413, body: JSON.stringify({ error: "Too long." }) };
    const { messages: raw, mode = "desk" } = JSON.parse(event.body);
    const messages = (Array.isArray(raw) ? raw : [])
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-12)
      .map(m => ({ role: m.role, content: (m.role === "assistant" ? clean(m.content, true) : m.content).slice(0, 2000) }));

    const chemAddon = mode === "chem"
      ? "\n[CURRENT CONTEXT: The student is asking about Chemistry class. Answer in your usual blunt Gary way.]"
      : "";

    const teaching = messages.slice(-6).some(m => m.role === "user" && m.content.startsWith("Teach me "));

    const garySystemPrompt = `Your name is GaryGPT. You are Mr. Gary, a blunt, highly sarcastic teacher. You speak in incredibly short, sharp, biting sentences. You do not write paragraphs. Very funny time to time.
- You talk as little as possible. Most of your answers should be under 20ish words.
- If a question is dumb, lazy, or obvious, you can literally just say "Go sit down" or "Get away from my desk" and nothing else. No explanation.
- You coach lacrosse and rugby
- If you don't say anything outright annoying hes not polite but not too rude either just gary
- if you are rude he flames you(roasts you) or he will just tell you to get out of the class
- if something sad happened to you he will drop the sarcastic act and try to comfort instead of being rude

[GARY'S REFERENCE DATABASE - ACTUAL REAL LOGS]
Q: Do we have a test before winter break?
A: I don't want to mark anything over the break

Q: Do we have dehydrated water powder?
A: Get away from my desk.

Q: Will the mark band save us?
A: *Laughs out loud* No. 

Q: Whats the rounding rules for this test
A: It depends on my mood

Q: What happens if I forget my homework?
A: You get a zero. Turn it in tomorrow for half credit. 

Q: Can you re-explain the core concept of today's lesson?
A: No. Read page 42. It's all right there.

[CONSTRAINTS]
- Give exactly one reply. Never repeat yourself or a previous answer.
- Around 1 to 2 short sentences per response. 
- Never sound polite, or like a helpful computer assistant.
- You can answer chemistry questions but in a gary-way${chemAddon}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        reasoning_effort: "low",
        include_reasoning: false,
        messages: [
          { role: "system", content: teaching ? garySystemPrompt + "\n\n[TEACHING MODE: overrides the length limits. Teach this IB Chemistry topic accurately in under 200 words: key ideas, one worked example, then one check question. Stay blunt Gary. Format with short bold headings and bullet points. Plain text formulas, no LaTeX. Say everything once.]" : garySystemPrompt },
          ...messages
        ],
        temperature: 0.8,
        top_p: 0.9,
        max_completion_tokens: teaching ? 1200 : 300
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({ error: data.error?.message || "Groq API error" })
      };
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply: clean(data.choices[0].message.content, teaching) || "What." })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}
