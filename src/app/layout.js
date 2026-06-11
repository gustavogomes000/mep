import "./globals.css";

export const metadata = {
  title: "Netflix do Amor — Marcos & Paula ❤️",
  description:
    "Uma história de amor que merece ser assistida. Feliz Dia dos Namorados, Marcos & Paula! 💕",
  keywords: ["dia dos namorados", "marcos", "paula", "amor", "netflix"],
  openGraph: {
    title: "Netflix do Amor — Marcos & Paula ❤️",
    description: "Uma história de amor que merece ser assistida.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
