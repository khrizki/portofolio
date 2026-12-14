import type { ActionFunctionArgs } from '@remix-run/node';
import { json } from '@remix-run/node';
import { portfolioData, skillsData, projectsData } from '~/data/portfolio';

type ChatRole = 'system' | 'user' | 'assistant';

interface ChatMessage {
  role: ChatRole;
  content: string;
}

const DEFAULT_MODEL = 'gpt-5-mini';
const BASE_URL = 'https://router.ariaseta.com/v1';

function buildSystemPrompt() {
  const { hero, about, experience, contact, social } = portfolioData;
  const skills = skillsData
    .map((c) => `${c.title}: ${c.skills.map((s) => `${s.name} (${s.level}%)`).join(', ')}`)
    .join('\n');
  const projects = projectsData
    .slice(0, 6)
    .map((p) => `- ${p.title} (${p.year}): ${p.description}`)
    .join('\n');
  const exp = experience
    .map((e) => `- ${e.role} di ${e.company} (${e.period}): ${e.description}`)
    .join('\n');
  const socials = social.map((s) => `${s.label}: ${s.url}`).join(', ');

  return [
    `Kamu adalah asisten AI di website portofolio ${hero.name}.`,
    `Jawab dengan ramah, singkat, dan informatif dalam bahasa yang dipakai pengguna (Indonesia/Inggris).`,
    `Tugasmu membantu pengunjung mengenal ${hero.name}, keahlian, pengalaman, proyek, dan cara menghubungi.`,
    `Jika ditanya hal di luar konteks portofolio, jawab sopan dan arahkan kembali ke topik portofolio.`,
    '',
    `Profil: ${hero.name} — ${hero.title}. ${hero.description}`,
    `Tentang: ${about.paragraphs.join(' ')}`,
    '',
    `Pengalaman:`,
    exp,
    '',
    `Keahlian:`,
    skills,
    '',
    `Proyek unggulan:`,
    projects,
    '',
    `Kontak: email ${contact.email}, telepon ${contact.phone}, lokasi ${contact.location}.`,
    `Sosial: ${socials}.`,
  ].join('\n');
}

export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, { status: 405 });
  }

  const apiKey = process.env.ARIASETA_API_KEY;
  if (!apiKey) {
    return json(
      { error: 'API key belum dikonfigurasi. Set ARIASETA_API_KEY di environment.' },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Body JSON tidak valid.' }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return json({ error: 'Field "messages" wajib berupa array.' }, { status: 400 });
  }

  // Sanitize and limit messages (keep last 12 turns to control cost)
  const userMessages: ChatMessage[] = rawMessages
    .filter(
      (m): m is { role: string; content: string } =>
        !!m &&
        typeof m === 'object' &&
        typeof (m as any).role === 'string' &&
        typeof (m as any).content === 'string'
    )
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .slice(-12)
    .map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content.slice(0, 2000),
    }));

  if (userMessages.length === 0) {
    return json({ error: 'Tidak ada pesan yang valid.' }, { status: 400 });
  }

  const model = process.env.ARIASETA_MODEL || DEFAULT_MODEL;
  const baseUrl = (process.env.ARIASETA_BASE_URL || BASE_URL).replace(/\/$/, '');

  const messages: ChatMessage[] = [
    { role: 'system', content: buildSystemPrompt() },
    ...userMessages,
  ];

  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await upstream.json().catch(() => null);

    if (!upstream.ok) {
      const upstreamMessage =
        (data as any)?.error?.message ||
        (data as any)?.message ||
        `Upstream error (${upstream.status})`;
      return json(
        { error: upstreamMessage },
        { status: upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502 }
      );
    }

    const content =
      (data as any)?.choices?.[0]?.message?.content?.toString?.().trim?.() || '';
    const usage = (data as any)?.usage ?? null;

    return json({ reply: content, model: (data as any)?.model ?? model, usage });
  } catch (err) {
    console.error('api.chat error:', err);
    return json({ error: 'Gagal menghubungi layanan AI.' }, { status: 502 });
  }
}

// Prevent GET on this resource route from rendering a default page.
export function loader() {
  return json({ ok: true, endpoint: '/api/chat', method: 'POST' });
}
