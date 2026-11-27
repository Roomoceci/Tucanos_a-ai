import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tucanos Açaí | Sabores do Norte",
  description: "Açaí e produtos do Norte do Pará no Santinho, norte de Florianópolis. Consulte valores pelo WhatsApp.",
  icons: {
    icon: "/logo-tucanos-acai-small.png",
    apple: "/logo-tucanos-acai-small.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR"><body>{children}</body></html>
  );
}
