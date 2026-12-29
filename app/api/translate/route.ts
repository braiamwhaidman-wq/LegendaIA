import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: Request) {
 try {
  const { text, source = "auto", target } = await req.json();
  if (typeof text !== "string" || !text.trim() || typeof target !== "string") return NextResponse.json({ error: "Texto e idioma de destino são obrigatórios." }, { status: 400 });
  const endpoint = process.env.LIBRETRANSLATE_URL;
  if (!endpoint) return NextResponse.json({ error: "Motor de tradução não configurado. Define LIBRETRANSLATE_URL nas variáveis de ambiente da Vercel." }, { status: 503 });
  const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text, source, target, format: "text", ...(process.env.LIBRETRANSLATE_API_KEY ? { api_key: process.env.LIBRETRANSLATE_API_KEY } : {}) }) });
  const data = await response.json();
  if (!response.ok) return NextResponse.json({ error: data.error || "O serviço de tradução recusou o pedido." }, { status: response.status });
  return NextResponse.json({ translatedText: data.translatedText });
 } catch { return NextResponse.json({ error: "Não foi possível contactar o serviço de tradução." }, { status: 500 }); }
}
