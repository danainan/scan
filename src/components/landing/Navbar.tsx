"use client";

import { useState, useEffect } from "react";
import { Menu, X, Users, Home, Search, Gift, MapPin, LogIn, UserPlus, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "หน้าแรก", href: "/", icon: Home },
    { name: "ค้นหานโยบาย", href: "/search", icon: Search },
    { name: "สวัสดิการ", href: "/benefits", icon: Gift },
    { name: "Onboarding", href: "/onboarding", icon: MapPin },
  ];

  // ป้องกัน scroll เมื่อเปิด sidebar
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Hamburger Menu Button - ทุก screen size */}
            <button
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(true)}
              aria-label="เปิดเมนู"
            >
              <Menu className="w-6 h-6 text-gray-600" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-800">HR Hub</span>
            </Link>

            {/* Login Button */}
            <div className="flex items-center gap-2 md:gap-4">
              <Link href="/login" className="hidden sm:block px-4 py-2 text-primary-600 font-medium hover:bg-primary-50 rounded-lg transition-colors">
                เข้าสู่ระบบ
              </Link>
              <Link href="/login/register" className="px-3 md:px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors text-sm md:text-base">
                <span className="hidden sm:inline">ลงทะเบียน</span>
                <LogIn className="w-5 h-5 sm:hidden" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Sidebar Menu - Left Side */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">HR Hub</span>
          </Link>
          <button
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(false)}
            aria-label="ปิดเมนู"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-xl transition-colors font-medium group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-gray-50">
          <div className="space-y-2">
            <Link href="/login" className="w-full flex items-center justify-center gap-2 px-4 py-3 text-primary-600 font-medium hover:bg-primary-50 rounded-xl transition-colors border border-primary-200" onClick={() => setIsMenuOpen(false)}>
              <LogIn className="w-5 h-5" />
              <span>เข้าสู่ระบบ</span>
            </Link>
            <Link href="/login/register" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors" onClick={() => setIsMenuOpen(false)}>
              <UserPlus className="w-5 h-5" />
              <span>ลงทะเบียน</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
