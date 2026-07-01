import "./globals.css";

export const metadata = {
  title: "AxilO AGENT — Autonomous Terminal Orchestrator",
  description:
    "AxilO AGENT is an elite, autonomous AI orchestrator and runtime engineered for terminal-first workflows, swarm delegation, and native execution on Termux and POSIX environments.",
  metadataBase: undefined,
  openGraph: {
    title: "AxilO AGENT",
    description:
      "Terminal-first autonomous AI orchestrator. Hidden system core. Swarm delegation. Zero-trail execution.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
