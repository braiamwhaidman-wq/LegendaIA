import { NextResponse } from "next/server";
export async function GET(req: Request) {
 const p = new URL(req.url).searchParams;
 const query = p.get("q")?.trim();
 if (!query) return NextResponse.json({ results: [] });
 const apiKey = process.env.OPENSUBTITLES_API_KEY;
 if (!apiKey) return NextResponse.json({ results: [], notice: "Pesquisa de legendas indisponível: configura OPENSUBTITLES_API_KEY." }, { status: 503 });
 try {
  const params = new URLSearchParams({ query, order_by: "download_count", order_direction: "desc", per_page: "20" });
  for (const name of ["languages","season_number","episode_number"," imdb_id"]) {
   const value = p.get(name.trim());
   if (value) params.set(name.trim(), value);
  }
  const response = await fetch("https://api.opensubtitles.com/api/v1/subtitles?" + params.toString(), { headers: { "Api-Key": apiKey, "Content-Type": "application/json", "User-Agent": "LegendaIA v1.0" }, next: { revalidate: 120 } });
  const data = await response.json();
  if (!response.ok) return NextResponse.json({ results: [], notice: data.message || "Erro ao pesquisar legendas." }, { status: response.status });
  return NextResponse.json({ results: (data.data || []).map((item: any) => ({ id: item.id, language: item.attributes?.language, release: item.attributes?.release, hearingImpaired: item.attributes?.hearing_impaired, downloads: item.attributes?.download_count, uploader: item.attributes?.uploader?.name, feature: item.attributes?.feature_details?.title, season: item.attributes?.feature_details?.season_number, episode: item.attributes?.feature_details?.episode_number, files: item.attributes?.files || [] })) });
 } catch { return NextResponse.json({ results: [], notice: "Não foi possível contactar OpenSubtitles." }, { status: 502 }); }
}
