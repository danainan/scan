"use client";

import { useState } from "react";
import { Search, Sparkles, Clock, ArrowRight, FileText, TrendingUp } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";

const suggestedQuestions = [
  "ลาคลอดได้กี่วัน?",
  "เบิกค่ารักษาพยาบาลยังไง?",
  "วันหยุดประจำปีมีกี่วัน?",
  "ลาป่วยต้องมีใบรับรองแพทย์ไหม?",
  "สวัสดิการทันตกรรมเบิกได้ปีละเท่าไหร่?",
  "ขอเปลี่ยนวันหยุดเป็นเงินได้ไหม?",
];

const recentSearches = [
  "การลาป่วย",
  "วันหยุดประจำปี",
  "ประกันสังคม",
];

const policyCategories = [
  { name: "การลา", count: 15, icon: Clock },
  { name: "สวัสดิการ", count: 23, icon: Sparkles },
  { name: "เงินเดือน", count: 12, icon: TrendingUp },
  { name: "เอกสาร", count: 18, icon: FileText },
];

const mockPolicies = [
  {
    id: "1",
    title: "นโยบายการลาคลอด",
    category: "การลา",
    summary: "พนักงานหญิงมีสิทธิลาคลอดได้ 98 วันโดยได้รับเงินเดือนเต็มจำนวน โดยแบ่งเป็นก่อนคลอด 45 วัน และหลังคลอด 53 วัน",
    views: 234,
    lastUpdated: "2024-01-15",
  },
  {
    id: "2",
    title: "สวัสดิการค่ารักษาพยาบาล",
    category: "สวัสดิการ",
    summary: "พนักงานมีสิทธิเบิกค่ารักษาพยาบาลสูงสุดปีละ 100,000 บาท โดยสามารถเบิกค่าใช้จ่ายทั้งตัวพนักงานและครอบครัว",
    views: 567,
    lastUpdated: "2024-02-20",
  },
  {
    id: "3",
    title: "วันหยุดประจำปี",
    category: "การลา",
    summary: "พนักงานมีสิทธิลาพักร้อนประจำปี 10 วันต่อปี สำหรับพนักงานที่ทำงานครบ 1 ปี และเพิ่มขึ้นตามอายุงาน",
    views: 892,
    lastUpdated: "2024-01-10",
  },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(mockPolicies);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
    
    // Simulate AI search
    setTimeout(() => {
      setIsSearching(false);
      // In real app, this would call API
    }, 1000);
  };

  const filteredResults = selectedCategory
    ? searchResults.filter((policy) => policy.category === selectedCategory)
    : searchResults;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>ค้นหาด้วย AI</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              ค้นหานโยบายบริษัท
            </h1>
            <p className="text-lg text-gray-600">
              ถามคำถามเป็นภาษาคนได้เลย AI จะช่วยหาคำตอบให้คุณ
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className={`w-5 h-5 ${isSearching ? 'text-primary-500 animate-pulse' : 'text-gray-400'}`} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="ถามคำถามเกี่ยวกับนโยบายบริษัท เช่น ลาคลอดได้กี่วัน?"
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 outline-none transition-all"
              />
            </div>

            {/* Recent Searches */}
            {!searchQuery && (
              <div className="mt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">ค้นหาล่าสุด:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => handleSearch(search)}
                      className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Suggested Questions */}
          {!searchQuery && (
            <div className="max-w-3xl mx-auto mb-12">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                คำถามยอดนิยม
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => handleSearch(question)}
                    className="p-4 bg-white border border-gray-200 rounded-xl text-left hover:border-primary-300 hover:bg-primary-50 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700 group-hover:text-primary-600">
                        {question}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary-600" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4">หมวดหมู่</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                      selectedCategory === null
                        ? "bg-primary-50 text-primary-600 font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>ทั้งหมด</span>
                      <span className="text-sm">{searchResults.length}</span>
                    </div>
                  </button>
                  {policyCategories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                        selectedCategory === category.name
                          ? "bg-primary-50 text-primary-600 font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <category.icon className="w-4 h-4" />
                          <span>{category.name}</span>
                        </div>
                        <span className="text-sm">{category.count}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Search Results */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600">
                  พบ <span className="font-semibold text-gray-900">{filteredResults.length}</span> ผลลัพธ์
                </p>
              </div>

              <div className="space-y-4">
                {filteredResults.map((policy) => (
                  <Link
                    key={policy.id}
                    href={`/search/${policy.id}`}
                    className="block bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                          {policy.title}
                        </h3>
                        <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-sm rounded-full">
                          {policy.category}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {policy.summary}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>อัปเดต {new Date(policy.lastUpdated).toLocaleDateString('th-TH')}</span>
                      <span>•</span>
                      <span>เข้าชม {policy.views.toLocaleString()} ครั้ง</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
