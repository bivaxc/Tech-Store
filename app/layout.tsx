import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getServerSession } from "next-auth/next";
import "svgmap/dist/svgMap.min.css";
import SessionProvider from "@/utils/SessionProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileTabBar from "@/components/MobileTabBar";
import Providers from "@/Providers";
import SessionTimeoutWrapper from "@/components/SessionTimeoutWrapper";
import AndroidBackButton from "@/components/AndroidBackButton";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export const metadata: Metadata = {
  title: {
    default: "TECH STORE | Electronics & Components",
    template: "%s | TECH STORE",
  },
  description:
    "Shop electronics, development boards, components and tech accessories at TECH STORE.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession();
  return (
    <html lang="en" data-theme="light">
      <body className={inter.className}>
        <SessionProvider session={session}>
          <SessionTimeoutWrapper />
          <AndroidBackButton />
          <Header />
          <Providers>{children}</Providers>
          <Footer />
          <MobileTabBar />
        </SessionProvider>
      </body>
    </html>
  );
}
