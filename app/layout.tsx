import type { Metadata } from "next";
import "@fontsource/baloo-2/400.css";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Una pregunta importante ☁️",
  description: "Algo que te quiero preguntar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
