
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");

    setUser(savedUser ? JSON.parse(savedUser) : null);
    setMenuOpen(false);
  }, [pathname]);

  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setMenuOpen(false);
    router.push("/");
  }

  const links = [
    { name: "Home", href: "/" },
    { name: "Subjects", href: "/subjects" },
    { name: "Practice", href: "/practice" },
    { name: "Quiz", href: "/quiz" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  function navLinkClass(href) {
    return `block py-2 transition hover:text-blue-400 ${
      pathname === href
        ? "text-blue-400 font-semibold"
        : "text-slate-300"
    }`;
  }

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="flex justify-between items-center py-4">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-blue-400"
          >
            SmartLearn
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-5">

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(link.href)}
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <>
                <span className="text-green-400">
                  {user.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className={navLinkClass("/login")}
              >
                Login
              </Link>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl p-2"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-700 py-4">

            <div className="flex flex-col gap-2">

              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={navLinkClass(link.href)}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {user ? (
                <>
                  <p className="text-green-400 py-2">
                    Welcome, {user.name}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className={navLinkClass("/login")}
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
              )}

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}
