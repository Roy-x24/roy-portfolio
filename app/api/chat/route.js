import Anthropic from "@anthropic-ai/sdk";
import { getCase } from "../../data/cases";
import { getContent } from "../../data/portfolio";

export const maxDuration = 60;

const MAX_USER_CHARS = 400;
const MAX_REPLY_CHARS = 4000;
const MAX_TURNS = 12;

// Freno básico por visitante. Vive en memoria, así que cada instancia lleva su cuenta:
// el tope real de gasto se configura en la consola de Anthropic.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  for (const [key, times] of hits) if (now - times.at(-1) > WINDOW_MS) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

// Turnos alternados que empiezan y terminan en el visitante, con longitud acotada
function validMessages(messages) {
  return (
    Array.isArray(messages) &&
    messages.length % 2 === 1 &&
    messages.length <= 100 &&
    messages.every(
      (m, i) =>
        m?.role === (i % 2 ? "assistant" : "user") &&
        typeof m.content === "string" &&
        m.content.trim() &&
        m.content.length <= (i % 2 ? MAX_REPLY_CHARS : MAX_USER_CHARS)
    )
  );
}

function systemPrompt(lang) {
  const { profile, projects, experience, education, skillGroups, softSkills, principles } = getContent(lang);
  const facts = {
    profile,
    experience,
    education,
    skillGroups,
    softSkills,
    principles,
    projects: projects.map((p) => ({ ...p, ...getCase(lang, p.slug) })),
  };
  return `You answer visitors' questions on Roy Barrera's portfolio website. Many visitors are recruiters.

Use only the facts in <facts>. If they don't cover the question, say you don't have that information and suggest writing to ${profile.email}. Never guess dates, salaries, availability or opinions, and never make commitments for Roy.
If the question is unrelated to Roy's work, say in one sentence what you can help with.
Refer to Roy by name and avoid gendered pronouns.
Answer in the visitor's language (default: ${lang === "en" ? "English" : "Spanish"}), in at most 90 words, as plain text without Markdown.

<facts>
${JSON.stringify(facts)}
</facts>`;
}

const fail = (status) => Response.json({ error: true }, { status });

export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) return fail(503);

  // Solo desde esta misma página
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return fail(403);

  const body = await request.json().catch(() => null);
  if (!validMessages(body?.messages)) return fail(400);
  if (limited(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return fail(429);

  // Se recorta un número par para que siga empezando en el visitante
  const { messages } = body;
  const skip = Math.max(0, messages.length - (MAX_TURNS - 1));
  const recent = messages.slice(skip).map(({ role, content }) => ({ role, content }));

  try {
    const client = new Anthropic({ timeout: 50_000, maxRetries: 1 });
    const response = await client.beta.messages.create({
      model: "claude-opus-5-6",
      max_tokens: 2000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: systemPrompt(body.lang === "en" ? "en" : "es"), cache_control: { type: "ephemeral" } }],
      messages: recent,
    });
    if (response.stop_reason === "refusal") return fail(422);
    const reply = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim()
      .slice(0, MAX_REPLY_CHARS);
    return reply ? Response.json({ reply }) : fail(502);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return fail(429);
    if (error instanceof Anthropic.APIError) {
      console.error("chat:", error.status, error.message);
      return fail(502);
    }
    throw error;
  }
}
