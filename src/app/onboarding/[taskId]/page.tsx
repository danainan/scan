"use client";

import { ArrowLeft, CheckCircle2, FileText, Video, ExternalLink, Calendar } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Navbar from "@/components/landing/Navbar";

const taskDetails = {
  "1": {
    title: "ส่งเอกสารเริ่มงาน",
    description: "กรุณาเตรียมและส่งเอกสารที่จำเป็นสำหรับการเริ่มงาน",
    dueDate: "วันที่ 1",
    category: "เอกสาร",
    status: "completed" as const,
    checklist: [
      { id: "1-1", text: "สำเนาบัตรประชาชน (พร้อมรับรองสำเนา)", completed: true },
      { id: "1-2", text: "สำเนาทะเบียนบ้าน (พร้อมรับรองสำเนา)", completed: true },
      { id: "1-3", text: "รูปถ่าย 1 นิ้ว จำนวน 2 ใบ", completed: true },
      { id: "1-4", text: "สำเนาวุฒิการศึกษา", completed: true },
      { id: "1-5", text: "สำเนาทรานสคริปต์", completed: true },
    ],
    resources: [
      { type: "document", title: "รายการเอกสารที่ต้องส่ง (PDF)", url: "#" },
      { type: "document", title: "แบบฟอร์มการรับรองสำเนา", url: "#" },
    ],
  },
  "2": {
    title: "อบรม Company Culture",
    description: "เรียนรู้เกี่ยวกับวัฒนธรรมองค์กร ค่านิยม และวิธีการทำงานของบริษัท",
    dueDate: "วันที่ 1-2",
    category: "อบรม",
    status: "completed" as const,
    checklist: [
      { id: "2-1", text: "ดูวิดีโอแนะนำบริษัท (30 นาที)", completed: true },
      { id: "2-2", text: "อ่าน Employee Handbook", completed: true },
      { id: "2-3", text: "เข้าร่วมเซสชันอบรมวัฒนธรรมองค์กร", completed: true },
      { id: "2-4", text: "ทำแบบทดสอบความเข้าใจ", completed: true },
    ],
    resources: [
      { type: "video", title: "วิดีโอแนะนำบริษัท", url: "#" },
      { type: "document", title: "Employee Handbook (PDF)", url: "#" },
      { type: "link", title: "แบบทดสอบออนไลน์", url: "#" },
    ],
  },
  "3": {
    title: "ตั้งค่าอุปกรณ์ IT",
    description: "รับและตั้งค่าอุปกรณ์ IT พร้อมระบบต่างๆ ที่จำเป็นสำหรับการทำงาน",
    dueDate: "วันที่ 3",
    category: "IT",
    status: "current" as const,
    checklist: [
      { id: "3-1", text: "รับอุปกรณ์จากฝ่าย IT (คอมพิวเตอร์, เมาส์, คีย์บอร์ด)", completed: true },
      { id: "3-2", text: "ตั้งค่า Email และ Password", completed: true },
      { id: "3-3", text: "ติดตั้งโปรแกรมที่จำเป็น (Slack, Zoom, etc.)", completed: false },
      { id: "3-4", text: "เข้าถึงระบบ HR และระบบภายใน", completed: false },
      { id: "3-5", text: "ทดสอบการเชื่อมต่อ VPN", completed: false },
    ],
    resources: [
      { type: "document", title: "คู่มือการตั้งค่าอุปกรณ์ (PDF)", url: "#" },
      { type: "video", title: "วิดีโอสอนการใช้งานระบบ", url: "#" },
      { type: "link", title: "ติดต่อฝ่าย IT Support", url: "#" },
    ],
  },
};

export default function TaskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const taskId = params.taskId as string;
  const task = taskDetails[taskId as keyof typeof taskDetails];
  
  const [checklist, setChecklist] = useState(task?.checklist || []);

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">ไม่พบ Task ที่คุณค้นหา</h1>
            <Link href="/onboarding" className="text-primary-600 hover:text-primary-700">
              กลับไปหน้า Onboarding
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const toggleChecklistItem = (itemId: string) => {
    setChecklist(
      checklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedCount = checklist.filter((item) => item.completed).length;
  const progress = (completedCount / checklist.length) * 100;
  const allCompleted = completedCount === checklist.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>กลับไปหน้า Onboarding</span>
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header Card */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      task.status === "completed"
                        ? "bg-green-500"
                        : task.status === "current"
                        ? "bg-primary-500 animate-pulse"
                        : "bg-gray-300"
                    }`}
                  >
                    {task.status === "completed" ? (
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    ) : (
                      <span className="text-white font-bold text-lg">
                        {taskId}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                        {task.category}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          task.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : task.status === "current"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {task.status === "completed"
                          ? "เสร็จแล้ว"
                          : task.status === "current"
                          ? "กำลังดำเนินการ"
                          : "รอดำเนินการ"}
                      </span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {task.title}
                    </h1>
                    <p className="text-gray-600">{task.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <Calendar className="w-4 h-4" />
                  <span>กำหนดส่ง: {task.dueDate}</span>
                </div>
              </div>

              {/* Progress Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">ความคืบหน้า</h3>
                  <span className="text-2xl font-bold text-primary-600">
                    {Math.round(progress)}%
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500">
                  เสร็จแล้ว {completedCount} จาก {checklist.length} รายการ
                </p>
              </div>

              {/* Checklist */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Checklist
                </h3>
                <div className="space-y-3">
                  {checklist.map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors ${
                        item.completed
                          ? "bg-green-50 border border-green-200"
                          : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleChecklistItem(item.id)}
                        className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500 mt-0.5"
                      />
                      <span
                        className={`flex-1 ${
                          item.completed
                            ? "text-gray-500 line-through"
                            : "text-gray-700"
                        }`}
                      >
                        {item.text}
                      </span>
                      {item.completed && (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Complete Button */}
              {allCompleted && task.status !== "completed" && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        เสร็จสมบูรณ์!
                      </h4>
                      <p className="text-sm text-gray-600">
                        คุณทำรายการทั้งหมดเสร็จแล้ว
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => router.push("/onboarding")}
                    className="w-full px-6 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
                  >
                    ทำเครื่องหมายว่าเสร็จแล้ว
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {/* Resources */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4">
                  แหล่งข้อมูลและเอกสาร
                </h3>
                <div className="space-y-3">
                  {task.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        {resource.type === "video" ? (
                          <Video className="w-5 h-5 text-primary-600" />
                        ) : resource.type === "document" ? (
                          <FileText className="w-5 h-5 text-primary-600" />
                        ) : (
                          <ExternalLink className="w-5 h-5 text-primary-600" />
                        )}
                      </div>
                      <span className="text-sm text-gray-700 group-hover:text-primary-600 flex-1">
                        {resource.title}
                      </span>
                    </a>
                  ))}
                </div>

                {/* Help Section */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    ต้องการความช่วยเหลือ?
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    หากมีคำถามหรือปัญหา สามารถติดต่อ Mentor หรือ HR ได้ทันที
                  </p>
                  <button className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    ติดต่อขอความช่วยเหลือ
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
