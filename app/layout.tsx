import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "LegendaIA — Legendas sem fronteiras", description: "Pesquisa, tradução e exportação de legendas SRT." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt"><body>{children}</body></html>; }
