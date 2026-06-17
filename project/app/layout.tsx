import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TradeSphere X AI - Your Personal AI Wealth Operating System',
  description: 'AI-powered investment ecosystem combining stock trading, portfolio management, wealth planning, AI advisory, social investing, and financial education.',
  openGraph: {
    title: 'TradeSphere X AI',
    description: 'Your Personal AI Wealth Operating System',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TradeSphere X AI',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0e17] text-white min-h-screen antialiased">
        <nav className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
          <div className="container mx-auto px-4">
            <div className="flex h-14 items-center justify-between">
              <div className="flex items-center gap-8">
                <a href="/" className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">TX</span>
                  </div>
                  <span className="font-bold text-lg hidden md:inline">TradeSphere X</span>
                </a>
                <div className="hidden lg:flex items-center gap-1">
                  <a href="/dashboard" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Dashboard</a>
                  <a href="/portfolio" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Portfolio</a>
                  <a href="/markets" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Markets</a>
                  <a href="/ai-copilot" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">AI Copilot</a>
                  <a href="/portfolio-doctor" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Portfolio Doctor</a>
                  <a href="/virtual-trading" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Virtual Trading</a>
                  <a href="/goals" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Goals</a>
                  <a href="/social" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted">Community</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sign In</a>
                <a href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">Get Started</a>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
