import type { Metadata } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gimnasio — reservas de clases",
  description: "Grilla semanal y reservas de clases del gimnasio. Metodologías de Desarrollo Web — UAI",
};

// Las fuentes (servidas desde el propio proyecto, sin pedirlas a Google
// en cada carga) y el <body>. La barra con sesión vive en el layout
// de (app) y el encabezado público en el de (public).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
