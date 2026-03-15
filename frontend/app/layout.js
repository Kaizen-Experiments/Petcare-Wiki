import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { HistoryProvider } from "@/hooks/useHistory";
import Sidebar from "@/components/layout/Sidebar";

export const metadata = {
  title: "PawPedia",
  description: "Your comprehensive pet care wiki",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans bg-paw-bg-tertiary dark:bg-paw-dark-bg-tertiary text-paw-text-primary dark:text-paw-dark-text-primary h-screen flex items-center justify-center">
        <ThemeProvider>
          <HistoryProvider>
            <div className="flex w-full max-w-[1100px] h-[92vh] border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden bg-paw-bg-primary dark:bg-paw-dark-bg-primary shadow-[0_4px_40px_rgba(0,0,0,0.08)]">
              <Sidebar />
              <main className="flex-1 overflow-y-auto">
                {children}
              </main>
            </div>
          </HistoryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
