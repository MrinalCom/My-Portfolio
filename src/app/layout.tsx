import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/navbar";
import { CommandPalette } from "@/components/command-palette";
import { LoadingScreen } from "@/components/loading-screen";
import { ScrollProgress } from "@/components/scroll-progress";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mrinal Anand | Developer Portfolio",
  description: "Modern developer portfolio for Mrinal Anand showcasing projects, skills, and experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} antialiased font-sans bg-background text-foreground selection:bg-primary/30`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <LoadingScreen />
            <ScrollProgress />
            <Navbar />
            <CommandPalette />
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
