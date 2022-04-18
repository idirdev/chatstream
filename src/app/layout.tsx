import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChatStream - Real-time Chat",
  description: "A real-time chat application built with Next.js and Socket.io",
  keywords: ["chat", "real-time", "socket.io", "nextjs", "typescript"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen chat-gradient">
        {children}
      </body>
    </html>
  );
}
