import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Nav from "@/components/Nav";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const lora = Lora({ variable: "--font-lora", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LinguaRead – learn Dutch by reading",
  description: "A free interactive e-book reader for language learners.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <StoreProvider>
          <Nav />
          <main className="md:pl-64 pb-24 md:pb-0">{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}
