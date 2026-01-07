"use client";

import { ArrowLeft, Download, Share2, Bookmark, Calendar, Eye, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/landing/Navbar";

const mockPolicyDetails = {
  "1": {
    title: "นโยบายการลาคลอด",
    category: "การลา",
    lastUpdated: "2024-01-15",
    views: 234,
    content: `
## สิทธิการลาคลอด

พนักงานหญิงมีสิทธิลาคลอดได้ **98 วัน** โดยได้รับเงินเดือนเต็มจำนวน

### การแบ่งวันลา
- **ก่อนคลอด**: 45 วัน
- **หลังคลอด**: 53 วัน

### เอกสารที่ต้องเตรียม
1. ใบรับรองแพทย์แสดงอายุครรภ์
2. แบบฟอร์มขอลาคลอด (แบบ HR-05)
3. สำเนาบัตรประชาชน
4. สำเนาทะเบียนสมรส (ถ้ามี)

### ขั้นตอนการขอลา
1. แจ้งหัวหน้างานล่วงหน้าอย่างน้อย 30 วัน
2. กรอกแบบฟอร์มขอลาคลอด
3. แนบเอกสารประกอบ
4. ส่งให้ HR เพื่ออนุมัติ
5. รอการอนุมัติประมาณ 3-5 วันทำการ

### หมายเหตุ
- สามารถลาก่อนกำหนดได้ในกรณีฉุกเฉิน
- หากคลอดก่อนกำหนด สามารถแจ้งภายหลังได้
- สามารถขอลาเพิ่มเติมได้ตามความจำเป็น (ไม่ได้รับค่าจ้าง)
    `,
    relatedPolicies: [
      { id: "2", title: "การลาป่วย" },
      { id: "3", title: "วันหยุดประจำปี" },
      { id: "4", title: "สวัสดิการสำหรับคุณแม่" },
    ],
    attachments: [
      { name: "แบบฟอร์มขอลาคลอด (HR-05).pdf", size: "245 KB" },
      { name: "ตัวอย่างใบรับรองแพทย์.pdf", size: "189 KB" },
    ],
  },
};

export default function PolicyDetailPage() {
  const params = useParams();
  const policyId = params.id as string;
  const policy = mockPolicyDetails[policyId as keyof typeof mockPolicyDetails];

  if (!policy) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">ไม่พบนโยบายที่คุณค้นหา</h1>
            <Link href="/search" className="text-primary-600 hover:text-primary-700">
              กลับไปหน้าค้นหา
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/search"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>กลับไปหน้าค้นหา</span>
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                {/* Header */}
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-sm rounded-full mb-4">
                    {policy.category}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    {policy.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>อัปเดต {new Date(policy.lastUpdated).toLocaleDateString('th-TH')}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{policy.views.toLocaleString()} ครั้ง</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mb-8 pb-8 border-b border-gray-100">
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>ดาวน์โหลด PDF</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>แชร์</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Bookmark className="w-4 h-4" />
                    <span>บันทึก</span>
                  </button>
                </div>

                {/* Content */}
                <div className="prose prose-gray max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: policy.content.replace(/\n/g, '<br />').replace(/##/g, '<h2>').replace(/###/g, '<h3>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/^\d+\./gm, '<li>').replace(/-/g, '<li>') }} />
                </div>
              </article>

              {/* Attachments */}
              {policy.attachments.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    เอกสารแนบ
                  </h3>
                  <div className="space-y-3">
                    {policy.attachments.map((file, index) => (
                      <a
                        key={index}
                        href="#"
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-red-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 group-hover:text-primary-600">
                              {file.name}
                            </p>
                            <p className="text-sm text-gray-500">{file.size}</p>
                          </div>
                        </div>
                        <Download className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {/* Related Policies */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4">นโยบายที่เกี่ยวข้อง</h3>
                <div className="space-y-3">
                  {policy.relatedPolicies.map((related) => (
                    <Link
                      key={related.id}
                      href={`/search/${related.id}`}
                      className="block p-3 rounded-xl hover:bg-primary-50 transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700 group-hover:text-primary-600">
                          {related.title}
                        </span>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary-600" />
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Ask AI */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">ยังมีคำถามเพิ่มเติม?</h4>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-colors">
                    ถาม AI Assistant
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
