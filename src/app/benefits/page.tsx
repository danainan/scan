"use client";

import { Heart, Stethoscope, GraduationCap, Plus, TrendingUp, Calendar, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";

const benefits = [
  {
    id: "insurance",
    icon: Heart,
    name: "ประกันสุขภาพ",
    used: 25000,
    total: 100000,
    color: "bg-red-500",
    bgColor: "bg-red-50",
    textColor: "text-red-600",
    borderColor: "border-red-200",
  },
  {
    id: "dental",
    icon: Stethoscope,
    name: "ทันตกรรม",
    used: 3500,
    total: 10000,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
  },
  {
    id: "training",
    icon: GraduationCap,
    name: "Training Budget",
    used: 15000,
    total: 30000,
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    borderColor: "border-purple-200",
  },
];

const recentClaims = [
  {
    id: "1",
    type: "ค่ารักษาพยาบาล",
    category: "insurance",
    date: "2024-12-15",
    amount: 2500,
    status: "approved" as const,
    description: "ตรวจสุขภาพประจำปี",
  },
  {
    id: "2",
    type: "ค่าทันตกรรม",
    category: "dental",
    date: "2024-12-10",
    amount: 1500,
    status: "approved" as const,
    description: "ขูดหินปูน",
  },
  {
    id: "3",
    type: "ค่าอบรม",
    category: "training",
    date: "2024-12-05",
    amount: 5000,
    status: "pending" as const,
    description: "React Advanced Workshop",
  },
  {
    id: "4",
    type: "ค่ารักษาพยาบาล",
    category: "insurance",
    date: "2024-11-28",
    amount: 3200,
    status: "approved" as const,
    description: "รักษาฟัน",
  },
  {
    id: "5",
    type: "ค่าอบรม",
    category: "training",
    date: "2024-11-20",
    amount: 8000,
    status: "rejected" as const,
    description: "AWS Certification",
    note: "งบประมาณไม่เพียงพอ",
  },
];

const upcomingRenewals = [
  {
    benefit: "ประกันสุขภาพ",
    renewDate: "2025-03-01",
    daysLeft: 73,
  },
  {
    benefit: "Training Budget",
    renewDate: "2025-01-01",
    daysLeft: 14,
  },
];

export default function BenefitsPage() {
  const totalUsed = benefits.reduce((sum, b) => sum + b.used, 0);
  const totalBudget = benefits.reduce((sum, b) => sum + b.total, 0);
  const overallPercentage = (totalUsed / totalBudget) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              สวัสดิการของฉัน
            </h1>
            <p className="text-lg text-gray-600">
              ติดตามยอดเบิกจ่ายและสถานะคำร้องทั้งหมด
            </p>
          </div>

          {/* Summary Card */}
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 mb-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-primary-100 mb-2">ภาพรวมทั้งหมด</p>
                <h2 className="text-4xl font-bold">
                  ฿{totalUsed.toLocaleString()}
                </h2>
                <p className="text-primary-100 mt-1">
                  จากงบประมาณ ฿{totalBudget.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{Math.round(overallPercentage)}%</div>
                <p className="text-primary-100 mt-1">ใช้ไปแล้ว</p>
              </div>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Benefits */}
            <div className="lg:col-span-2 space-y-6">
              {/* Benefit Cards */}
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    รายการสวัสดิการ
                  </h3>
                  <Link
                    href="/benefits/submit"
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    <span>ยื่นคำร้องใหม่</span>
                  </Link>
                </div>

                {benefits.map((benefit) => {
                  const percentage = (benefit.used / benefit.total) * 100;
                  const remaining = benefit.total - benefit.used;

                  return (
                    <div
                      key={benefit.id}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 ${benefit.bgColor} rounded-xl flex items-center justify-center`}
                          >
                            <benefit.icon className={`w-6 h-6 ${benefit.textColor}`} />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {benefit.name}
                            </h4>
                            <p className="text-sm text-gray-500">
                              คงเหลือ ฿{remaining.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-gray-900">
                            {Math.round(percentage)}%
                          </p>
                          <p className="text-sm text-gray-500">ใช้ไปแล้ว</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>฿{benefit.used.toLocaleString()}</span>
                          <span>฿{benefit.total.toLocaleString()}</span>
                        </div>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${benefit.color} rounded-full transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recent Claims */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  ประวัติการเบิกจ่าย
                </h3>
                <div className="space-y-3">
                  {recentClaims.map((claim) => (
                    <Link
                      key={claim.id}
                      href={`/benefits/claim/${claim.id}`}
                      className="block p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-gray-900">
                              {claim.type}
                            </h4>
                            <span
                              className={`text-xs px-2 py-1 rounded-full ${
                                claim.status === "approved"
                                  ? "bg-green-100 text-green-700"
                                  : claim.status === "pending"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {claim.status === "approved"
                                ? "อนุมัติแล้ว"
                                : claim.status === "pending"
                                ? "รอดำเนินการ"
                                : "ไม่อนุมัติ"}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">
                            {claim.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(claim.date).toLocaleDateString('th-TH', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                          {claim.note && (
                            <p className="text-xs text-red-600 mt-1">
                              หมายเหตุ: {claim.note}
                            </p>
                          )}
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-lg font-semibold text-gray-900">
                            ฿{claim.amount.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">สถิติด่วน</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">อนุมัติแล้ว</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {recentClaims.filter((c) => c.status === "approved").length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-yellow-600" />
                      <span className="text-sm text-gray-700">รอดำเนินการ</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {recentClaims.filter((c) => c.status === "pending").length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <span className="text-sm text-gray-700">ไม่อนุมัติ</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {recentClaims.filter((c) => c.status === "rejected").length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Upcoming Renewals */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  การต่ออายุ
                </h3>
                <div className="space-y-3">
                  {upcomingRenewals.map((renewal, index) => (
                    <div key={index} className="p-3 bg-primary-50 rounded-xl">
                      <p className="font-medium text-gray-900 mb-1">
                        {renewal.benefit}
                      </p>
                      <p className="text-sm text-gray-600">
                        ต่ออายุใน {renewal.daysLeft} วัน
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(renewal.renewDate).toLocaleDateString('th-TH')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-semibold text-gray-900 mb-3">💡 เคล็ดลับ</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• เก็บใบเสร็จไว้เพื่อเบิกคืนได้</li>
                  <li>• ยื่นคำร้องภายใน 30 วัน</li>
                  <li>• ตรวจสอบยอดคงเหลือก่อนใช้</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
