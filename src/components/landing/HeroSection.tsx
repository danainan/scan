"use client";

import { useState } from "react";
import { Search, Sparkles, ArrowRight } from "lucide-react";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const suggestedQueries = [
    "ลาคลอดได้กี่วัน?",
    "เบิกค่ารักษาพยาบาลยังไง?",
    "วันหยุดประจำปีมีกี่วัน?",
  ];

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>ขับเคลื่อนด้วย AI</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          ศูนย์รวมบริการพนักงาน
          <span className="block text-gradient mt-2">Employee Self-Service Hub</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          เปลี่ยนหน้าเว็บสวัสดิการพนักงานที่น่าเบื่อ ให้กลายเป็นเครื่องมือที่โต้ตอบได้
          ค้นหาข้อมูลนโยบายด้วยภาษาธรรมชาติ ติดตามสวัสดิการ และจัดการงาน Onboarding ได้ในที่เดียว
        </p>

        {/* Search Box */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ถามคำถามเกี่ยวกับนโยบายบริษัท..."
              className="w-full pl-12 pr-32 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 outline-none transition-all"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors flex items-center gap-2">
              <span>ค้นหา</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Suggested Queries */}
        <div className="flex flex-wrap justify-center gap-2">
          <span className="text-sm text-gray-500">ลองถาม:</span>
          {suggestedQueries.map((query) => (
            <button
              key={query}
              onClick={() => setSearchQuery(query)}
              className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors"
            >
              {query}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">500+</div>
            <div className="text-sm text-gray-500 mt-1">นโยบายในระบบ</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">10K+</div>
            <div className="text-sm text-gray-500 mt-1">พนักงานใช้งาน</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">24/7</div>
            <div className="text-sm text-gray-500 mt-1">พร้อมให้บริการ</div>
          </div>
        </div>
      </div>
    </section>
  );
}
