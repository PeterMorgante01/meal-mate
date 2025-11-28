import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export const metadata: Metadata = {
  title: "Meal Mate – Smart Recipe & Meal Planner",
  description: "Smart recipes and simple meal planning for busy weeks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8 min-h-[70vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
