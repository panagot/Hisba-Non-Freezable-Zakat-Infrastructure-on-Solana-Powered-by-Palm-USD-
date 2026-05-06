import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { HisbaProviders } from "@/components/providers/wallet-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hisba — Non-freezable Zakat Infrastructure on Solana",
  description:
    "Hisba is the Shariah-compliant Zakat protocol built on Solana, powered by Palm USD. Calculate, distribute, and prove your Zakat — on-chain, transparent, and impossible to freeze.",
  keywords: [
    "Zakat",
    "PUSD",
    "Palm USD",
    "Solana",
    "Shariah-compliant DeFi",
    "Islamic finance",
    "non-freezable stablecoin",
  ],
  authors: [{ name: "Hisba Protocol" }],
  openGraph: {
    title: "Hisba — Non-freezable Zakat on Solana",
    description: "Pay your Zakat in 30 seconds. Powered by Palm USD on Solana.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain">
        <HisbaProviders>
          <TooltipProvider delayDuration={200}>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster
              theme="dark"
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "var(--background-elev-2)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--foreground)",
                },
              }}
            />
          </TooltipProvider>
        </HisbaProviders>
      </body>
    </html>
  );
}
