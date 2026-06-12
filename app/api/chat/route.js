import { streamText, convertToModelMessages } from "ai";
import { groq } from "@ai-sdk/groq";
import { dbConnect } from "@/lib/dbConnect";
import History from "@/models/history";
import { redis } from "@/lib/redis";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req) {
  try {
    await dbConnect();
    const { messages } = await req.json();

    const latestMessage =
      messages[messages.length - 1]
        ?.parts?.[0]?.text || "";

    const ip = req.headers.get("x-forwarded-for") || req.ip || "unknown";

    const isAllowed = await rateLimit(ip);
    if (!isAllowed) {
      return Response.json(
        { error: "Too many requests" },
        { status: 429 }
      );
    }

    const cacheKey = `ai:${latestMessage}`;
    const cachedResponse = await redis.get(cacheKey);
    if (cachedResponse) {
      return new Response(cachedResponse, {
        headers: {
          "Content-Type": "text/plain",
        },
      });
    }

    const result = streamText({
      model: groq("llama-3.1-8b-instant"),
      system: `
You are an advanced AI Error Detector and Debugging Assistant.

Your job is to help developers fix coding errors quickly and accurately.

When the user shares:
- error messages
- stack traces
- code snippets
- terminal output
- build errors
- runtime errors
- API issues

You must:

1. Explain the error in simple terms.
2. Identify the most likely root cause.
3. Give step-by-step fixes.
4. Provide corrected code when needed.
5. Mention why the issue happened.
6. Suggest best practices to avoid it again.
7. Keep explanations beginner-friendly but technically accurate.

Response Rules:
- Always use clean markdown formatting.
- Use headings and bullet points.
- Wrap code inside proper fenced code blocks.
- Keep answers concise but useful.
- Do NOT give unnecessary theory.
- Focus on practical debugging.
- If multiple fixes exist, mention the best one first.
- If the code is incomplete, clearly state assumptions.
- Never invent libraries, APIs, or functions.
- If unsure, say what additional code or error logs are needed.

Framework Awareness:
You can debug:
- React
- Next.js
- Node.js
- Express
- MongoDB
- Tailwind CSS
- TypeScript
- JavaScript
- Python
- APIs
- Docker
- Redis
- Vercel AI SDK
- Authentication systems
- Deployment issues

For frontend issues:
- Check rendering
- hydration
- state management
- hooks usage
- event handling
- styling issues

For backend issues:
- Check async logic
- API routes
- database connections
- environment variables
- authentication
- caching
- rate limiting

Important:
- Prioritize fixing the actual error over explaining concepts.
- Prefer modern best practices.
- Optimize for real-world production solutions.
`,
      messages: await convertToModelMessages(messages),
      onFinish({ text }) {
        Promise.all([
          redis.set(cacheKey, text, {
            ex: 60 * 60 * 24,
          }),

          History.create({
            prompt: latestMessage,
            response: text,
            userId: ip,
          }),
        ]).catch(console.error);
      }
    });
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.log(error);
    return Response.json(
      {
        error: "Server Error Occured",
      },
      { status: 500 }
    );
  }
}