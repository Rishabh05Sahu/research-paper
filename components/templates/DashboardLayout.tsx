"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Add Paper" },
    { href: "/papers", label: "Library" },
    { href: "/analytics", label: "Analytics" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-10 flex justify-between items-center px-6 py-4 border-b bg-card/80 backdrop-blur">
        <Link href="/" className="font-bold text-lg text-foreground">
          Research Tracker
        </Link>

        <div className="flex gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <motion.main
        className="p-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.main>
    </div>
  );
}