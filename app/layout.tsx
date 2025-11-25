import type { Metadata } from "next";
import "./globals.css";
import { Tajawal } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";
import NotificationCenter from "@/components/Notification";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  variable: "--font-tajawal",
  weight: ["400", "500", "700", "800"]
});

export const metadata: Metadata = {
  title: "Hamuza - ???? ?????? ?????????",
  description:
    "????? ??? ???? ?????? ??????? ?? ??????: ?????? ???????? ???????? ????????? ?????."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${tajawal.variable} bg-[rgb(var(--background))] text-[rgb(var(--foreground))] min-h-screen`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Hamuza - ???? ?????? ?????????
                </h1>
                <ThemeToggle />
              </div>
              {children}
            </main>
          </div>
          <NotificationCenter />
        </ThemeProvider>
      </body>
    </html>
  );
}

