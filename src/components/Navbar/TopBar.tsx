"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { FaHeart, FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { Button } from "@heroui/react";
import { useTheme } from "next-themes";
import Image from "next/image";

const TopBar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
   
    const mountLogically = () => {
         setMounted(true);
    }

    mountLogically();
  }, []);

  

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(theme === "dark" ? "light" : "dark");
  }; 

  const logoSrc = theme === "dark" ? "/logo-dark.svg" : "/logo-light.svg";

  return (
    <header className="w-full">
      <nav className="w-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-red-500 text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2 text-white no-underline">
                <span className="p-2 rounded-full bg-white/10 text-pink-50 flex items-center justify-center">
                  {mounted && !logoError ? (
                    <Image
                      src={logoSrc}
                      alt="Matcher logo"
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain"
                      onError={() => setLogoError(true)}
                    />
                  ) : (
                    <FaHeart className="w-5 h-5 text-white" />
                  )}
                </span>
                <span className="font-semibold text-lg">Matcher</span>
              </Link>
            </div>

            {/* Desktop nav & actions */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-4">
                <Link href="/" className="hover:underline">Home</Link>
                <Link href="/matches" className="hover:underline">Matches</Link>
                <Link href="/messages" className="hover:underline">Messages</Link>
                <Link href="/profile" className="hover:underline">Profile</Link>
              </div>

              <div className="flex items-center gap-3">
                {/* Theme toggler */}
                <button
                  aria-label="Toggle theme"
                  onClick={toggleTheme}
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
                >
                  { mounted ? (theme === "dark" ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-4 h-4" />) : <FaMoon className="w-4 h-4" />}
                </button>

                <Button variant="ghost" className="bg-white/10 text-white hover:bg-white/20">
                    <Link href="/signin">Sign in</Link>
                </Button>
                <Button className="bg-white text-pink-600 hover:opacity-95">
                    <Link href="/register">Sign up</Link>
                    </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((s) => !s)}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
              >
                {menuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
              </button>

              {/* Theme toggler (mobile) */}
              <button
                aria-label="Toggle theme"
                onClick={toggleTheme}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
              >
                { mounted ? (theme === "dark" ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-4 h-4" />) : <FaMoon className="w-4 h-4" /> }
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav area */}
        <div className={`md:hidden ${menuOpen ? "block" : "hidden"} bg-gradient-to-r from-pink-500 via-fuchsia-500 to-red-500/90 text-white`}>
          <div className="px-4 py-3 flex flex-col gap-3">
            <Link href="/lists" onClick={() => setMenuOpen(false)}>List</Link>
            <Link href="/matches" onClick={() => setMenuOpen(false)}>Matches</Link>
            <Link href="/messages" onClick={() => setMenuOpen(false)}>Messages</Link>
            <Link href="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" className="bg-white/10 text-white">Sign in</Button>
              <Button className="bg-white text-pink-600">Sign up</Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default TopBar;
