import { NextResponse } from "next/server";
export async function GET(req: Request) {
 const q = new URL(req.url).searchParams.get("q")?.trim();
 if (!q) return NextResponse.json({ results: [] });
 const key = process.env.TMDB_API_KEY;
 if (!key) return NextResponse.json({ results: [], notice: "Pesquisa TMDB indisponível: configura TMDB_API_KEY nas variáveis de ambiente." });
 try {
  const r = await fetch("https://api.themoviedb.org/3/search/multi?query=" + encodeURIComponent(q) + "&include_adult=false&language=pt-PT&page=1", { headers: { Authorization: "Bearer " + key, accept: "application/json" }, next: { revalidate: 300 } });
  if (!r.ok) throw new Error("TMDB error");
  const data = await r.json();
  return NextResponse.json({ results: (data.results || []).filter((x: any) => x.media_type === "tv" || x.media_type === "movie").slice(0, 10).map((x: any) => ({ id: x.id, type: x.media_type, title: x.name || x.title, originalTitle: x.original_name || x.original_title, year: (x.first_air_date || x.release_date || "").slice(0,4), overview: x.overview, poster: x.poster_path ? "https://image.tmdb.org/t/p/w185" + x.poster_path : null })) });
 } catch { return NextResponse.json({ results: [], notice: "Erro ao pesquisar no TMDB." }, { status: 502 }); }
}
