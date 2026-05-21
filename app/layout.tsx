import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JNR Shisha 30K | Mayorista CABA / GBA",
  description:
    "Venta mayorista JNR Shisha Hookah Box 30K. Consultas por WhatsApp, stock permanente y caja surtida.",
  openGraph: {
    title: "JNR Shisha 30K",
    description: "Hookah Box 30K con Dual Mesh, display HD y 15 sabores disponibles.",
    images: ["/product/jnr-frontal.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
