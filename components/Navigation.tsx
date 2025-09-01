"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    {
      href: "/",
      label: "🏠 Home",
      description: "Overview and features",
    },
    {
      href: "/explorer",
      label: "🎵 Explorer",
      description: "Browse chords",
    },
    {
      href: "/practice",
      label: "🎮 Practice",
      description: "Quiz game",
    },
    {
      href: "/progression",
      label: "🎼 Progression",
      description: "Build progressions",
    },
  ];

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                pathname === item.href
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <div className="text-center">
                <div className="text-lg mb-1">{item.label}</div>
                <div className="text-xs text-gray-400">{item.description}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
