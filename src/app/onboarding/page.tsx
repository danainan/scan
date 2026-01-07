"use client";

import { Check, Circle, Calendar, Users, FileText, Video, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";

const onboardingSteps = [
  {
    id: "1",
    title: "ส่งเอกสารเริ่มงาน",
    description: "สำเนาบัตรประชาชน, สำเนาทะเบียนบ้าน, รูปถ่าย",
    status: "completed" as const,
    dueDate: "วันที่ 1",
    date: "2024-12-01",
    category: "เอกสาร",
  },
  {
    id: "2",
    title: "อบรม Company Culture",
    description: "เรียนรู้วัฒนธรรมองค์กรและค่านิยมของบริษัท",
    status: "completed" as const,
    dueDate: "วันที่ 1-2",
    date: "2024-12-02",
    category: "อบรม",
  },
  {
    id: "3",
    title: "ตั้งค่าอุปกรณ์ IT",
    description: "รับคอมพิวเตอร์, ตั้งค่า Email และระบบต่างๆ",
    status: "current" as const,
    dueDate: "วันที่ 3",
    date: "2024-12-18",
    category: "IT",
  },
  {
    id: "4",
    title: "พบ Mentor",
    description: "แนะนำตัวกับ Mentor และวางแผนการทำงาน",
    status: "pending" as const,
    dueDate: "วันที่ 4-5",
    date: "2024-12-20",
    category: "การพัฒนา",
  },
  {
    id: "5",
    title: "อบรมความปลอดภัย",
    description: "เรียนรู้กฎระเบียบด้านความปลอดภัยในที่ทำงาน",
    status: "pending" as const,
    dueDate: "วันที่ 7",
    date: "2024-12-25",
    category: "อบรม",
  },
  {
    id: "6",
    title: "ประเมินผลช่วงทดลองงาน",
    description: "รับ Feedback และวางแผนการพัฒนา",
    status: "pending" as const,
    dueDate: "เดือนที่ 3",
    date: "2025-03-01",
    category: "การพัฒนา",
  },
];

const milestones = [
  { day: 7, title: "สัปดาห์แรก", completed: true },
  { day: 30, title: "เดือนแรก", completed: false },
  { day: 90, title: "ทดลองงาน", completed: false },
];

const stats = [
  { label: "วันทำงาน", value: "18", color: "text-primary-600" },
  { label: "Task เสร็จแล้ว", value: "2/6", color: "text-green-600" },
  { label: "วันเหลือทดลองงาน", value: "72", color: "text-orange-600" },
];

export default function OnboardingPage() {
  const completedSteps = onboardingSteps.filter((step) => step.status === "completed").length;
  const progress = (completedSteps / onboardingSteps.length) * 100;
  const currentStep = onboardingSteps.find((step) => step.status === "current");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Onboarding Roadmap
            </h1>
            <p className="text-lg text-gray-600">
              ยินดีต้อนรับ! ติดตามความคืบหน้าในช่วงทดลองงานของคุณ
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Card */}
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 text-white">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-primary-100 mb-2">ความคืบหน้าโดยรวม</p>
                    <h2 className="text-4xl font-bold">
                      {Math.round(progress)}%
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-5xl font-bold">{completedSteps}/{onboardingSteps.length}</p>
                    <p className="text-primary-100 mt-1">Tasks เสร็จแล้ว</p>
                  </div>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Current Task Highlight */}
              {currentStep && (
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                      <Circle className="w-6 h-6 text-white fill-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-yellow-700 font-semibold mb-1">
                        กำลังดำเนินการ
                      </p>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {currentStep.title}
                      </h3>
                      <p className="text-gray-600 mb-3">{currentStep.description}</p>
                      <Link
                        href={`/onboarding/${currentStep.id}`}
                        className="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700"
                      >
                        <span>ดูรายละเอียด</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  รายการ Tasks
                </h3>
                <div className="space-y-4">
                  {onboardingSteps.map((step, index) => (
                    <Link
                      key={step.id}
                      href={`/onboarding/${step.id}`}
                      className={`block p-5 rounded-2xl transition-all border-2 ${
                        step.status === "current"
                          ? "bg-primary-50 border-primary-300 shadow-sm"
                          : step.status === "completed"
                          ? "bg-gray-50 border-gray-100 hover:bg-gray-100"
                          : "border-gray-100 hover:bg-gray-50 hover:border-gray-200"
                      }`}
                    >
                      <div className="flex gap-4">
                        {/* Status Icon */}
                        <div className="flex-shrink-0 mt-1">
                          {step.status === "completed" ? (
                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                              <Check className="w-6 h-6 text-white" />
                            </div>
                          ) : step.status === "current" ? (
                            <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center animate-pulse">
                              <Circle className="w-5 h-5 text-white fill-white" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 border-2 border-gray-300 rounded-full flex items-center justify-center">
                              <span className="text-gray-400 font-semibold">{index + 1}</span>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4
                                  className={`font-semibold text-lg ${
                                    step.status === "completed"
                                      ? "text-gray-500 line-through"
                                      : step.status === "current"
                                      ? "text-primary-700"
                                      : "text-gray-800"
                                  }`}
                                >
                                  {step.title}
                                </h4>
                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                                  {step.category}
                                </span>
                              </div>
                              <p className="text-gray-600 text-sm mb-2">
                                {step.description}
                              </p>
                              <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {step.dueDate}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Milestones */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4">Milestones</h3>
                <div className="space-y-4">
                  {milestones.map((milestone) => (
                    <div
                      key={milestone.day}
                      className={`p-4 rounded-xl ${
                        milestone.completed
                          ? "bg-green-50 border border-green-200"
                          : "bg-gray-50 border border-gray-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`font-semibold ${
                            milestone.completed ? "text-green-700" : "text-gray-700"
                          }`}
                        >
                          {milestone.title}
                        </span>
                        {milestone.completed && (
                          <Check className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">วันที่ {milestone.day}</p>
                    </div>
                  ))}
                </div>

                {/* Resources */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">แหล่งข้อมูล</h4>
                  <div className="space-y-2">
                    <a
                      href="#"
                      className="flex items-center gap-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <FileText className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-700">Employee Handbook</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Video className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-700">วิดีโออบรม</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Users className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-700">ติดต่อ Mentor</span>
                    </a>
                  </div>
                </div>

                {/* Help */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">ต้องการความช่วยเหลือ?</h4>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-colors">
                    ติดต่อ HR
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
