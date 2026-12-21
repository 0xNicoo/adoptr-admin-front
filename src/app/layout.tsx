import type { Metadata, Viewport } from "next";
import { Geist, Lilita_One } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ToastProvider } from "./components/ui/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const lilitaOne = Lilita_One({
  variable: "--font-lilita-one",
  weight: "400",
  subsets: ["latin"],
});

const gentyDemo = localFont({
  src: "../fonts/GentyDemo-Regular.ttf",
  variable: "--font-genty-demo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adoptr Admin",
  description: "Administración de Adoptr",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1C3EB2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${lilitaOne.variable} ${gentyDemo.variable}`}>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
