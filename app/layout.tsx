import "./globals.css";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "BuildFlow",
  description: "AI-Powered Multi-Agent Product Builder",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900 antialiased">
        {/* Center entire workspace with consistent global behavior */}
        <div className="w-full min-h-screen flex flex-col">
          <AppShell>{children}</AppShell>
        </div>
      </body>
    </html>
  );
}

