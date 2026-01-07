"use client";

import { ArrowLeft, Calendar, CheckCircle2, Clock, AlertCircle, FileText, Download, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/landing/Navbar";

interface ClaimData {
  id: string;
  type: string;
  category: string;
  categoryName: string;
  amount: number;
  status: "approved" | "pending" | "rejected";
  description: string;
  submittedDate: string;
  approvedDate?: string;
  rejectedDate?: string;
  serviceDate: string;
  hospital?: string;
  venue?: string;
  timeline: Array<{
    status: string;
    date: string;
    completed: boolean;
  }>;
  attachments: Array<{
    id: string;
    name: string;
    size: string;
    type: string;
    url?: string;
  }>;
  approver?: {
    name: string;
    position: string;
    note: string;
  };
  rejectionReason?: string;
  estimatedApproval?: string;
}

const claimDetails: Record<string, ClaimData> = {
  "1": {
    id: "CLM-2024-001",
    type: "ค่ารักษาพยาบาล",
    category: "insurance",
    categoryName: "ประกันสุขภาพ",
    amount: 2500,
    status: "approved" as const,
    description: "ตรวจสุขภาพประจำปี",
    submittedDate: "2024-12-15",
    approvedDate: "2024-12-16",
    serviceDate: "2024-12-14",
    hospital: "โรงพยาบาลกรุงเทพ",
    timeline: [
      { status: "ส่งคำร้อง", date: "2024-12-15 10:30", completed: true },
      { status: "ตรวจสอบเอกสาร", date: "2024-12-15 14:20", completed: true },
      { status: "อนุมัติ", date: "2024-12-16 09:15", completed: true },
      { status: "โอนเงิน", date: "2024-12-18 11:00", completed: true },
    ],
    attachments: [
      { id: "1", name: "ใบเสร็จค่ารักษา.pdf", size: "245 KB", type: "pdf", url: "#" },
      { id: "2", name: "ใบรับรองแพทย์.pdf", size: "189 KB", type: "pdf", url: "#" },
    ],
    approver: {
      name: "คุณสมชาย ใจดี",
      position: "HR Manager",
      note: "เอกสารครบถ้วน อนุมัติแล้ว",
    },
  },
  "3": {
    id: "CLM-2024-003",
    type: "ค่าอบรม",
    category: "training",
    categoryName: "Training Budget",
    amount: 5000,
    status: "pending" as const,
    description: "React Advanced Workshop",
    submittedDate: "2024-12-05",
    serviceDate: "2024-12-01",
    venue: "อาคาร IT Tower",
    timeline: [
      { status: "ส่งคำร้อง", date: "2024-12-05 15:30", completed: true },
      { status: "ตรวจสอบเอกสาร", date: "2024-12-06 10:00", completed: true },
      { status: "รออนุมัติ", date: "-", completed: false },
      { status: "โอนเงิน", date: "-", completed: false },
    ],
    attachments: [
      { id: "1", name: "ใบเสร็จค่าอบรม.pdf", size: "312 KB", type: "pdf", url: "#" },
      { id: "2", name: "Certificate.pdf", size: "156 KB", type: "pdf", url: "#" },
    ],
    estimatedApproval: "3-5 วันทำการ",
  },
  "5": {
    id: "CLM-2024-005",
    type: "ค่าอบรม",
    category: "training",
    categoryName: "Training Budget",
    amount: 8000,
    status: "rejected" as const,
    description: "AWS Certification",
    submittedDate: "2024-11-20",
    rejectedDate: "2024-11-22",
    serviceDate: "2024-11-15",
    venue: "AWS Training Center",
    timeline: [
      { status: "ส่งคำร้อง", date: "2024-11-20 14:00", completed: true },
      { status: "ตรวจสอบเอกสาร", date: "2024-11-21 09:30", completed: true },
      { status: "ไม่อนุมัติ", date: "2024-11-22 11:45", completed: true },
    ],
    attachments: [
      { id: "1", name: "ใบเสร็จค่าอบรม.pdf", size: "280 KB", type: "pdf", url: "#" },
    ],
    approver: {
      name: "คุณสมหญิง จริงใจ",
      position: "Training Manager",
      note: "งบประมาณสำหรับ Training ในไตรมาสนี้หมดแล้ว สามารถยื่นคำร้องใหม่ในไตรมาสหน้าได้",
    },
  },
};

export default function ClaimDetailPage() {
  const params = useParams();
  const claimId = params.claimId as string;
  const claim = claimDetails[claimId as keyof typeof claimDetails];

  if (!claim) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">ไม่พบคำร้องที่คุณค้นหา</h1>
            <Link href="/benefits" className="text-primary-600 hover:text-primary-700">
              กลับไปหน้าสวัสดิการ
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
            href="/benefits"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าสวัสดิการ</span>
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Status Card */}
              <div className={`rounded-2xl p-6 border-2 ${
                claim.status === "approved"
                  ? "bg-green-50 border-green-200"
                  : claim.status === "pending"
                  ? "bg-yellow-50 border-yellow-200"
                  : "bg-red-50 border-red-200"
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    claim.status === "approved"
                      ? "bg-green-500"
                      : claim.status === "pending"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}>
                    {claim.status === "approved" ? (
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    ) : claim.status === "pending" ? (
                      <Clock className="w-7 h-7 text-white" />
                    ) : (
                      <AlertCircle className="w-7 h-7 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h2 className={`text-2xl font-bold mb-2 ${
                      claim.status === "approved"
                        ? "text-green-900"
                        : claim.status === "pending"
                        ? "text-yellow-900"
                        : "text-red-900"
                    }`}>
                      {claim.status === "approved"
                        ? "คำร้องได้รับการอนุมัติแล้ว"
                        : claim.status === "pending"
                        ? "กำลังรอดำเนินการ"
                        : "คำร้องไม่ได้รับการอนุมัติ"}
                    </h2>
                    <p className={`${
                      claim.status === "approved"
                        ? "text-green-700"
                        : claim.status === "pending"
                        ? "text-yellow-700"
                        : "text-red-700"
                    }`}>
                      {claim.status === "approved"
                        ? "เงินจะโอนเข้าบัญชีของคุณภายใน 3-5 วันทำการ"
                        : claim.status === "pending"
                        ? `ประมาณการอนุมัติ: ${claim.estimatedApproval}`
                        : "กรุณาตรวจสอบหมายเหตุจากผู้อนุมัติด้านล่าง"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Claim Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  รายละเอียดคำร้อง
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">เลขที่คำร้อง</span>
                    <span className="font-semibold text-gray-900 font-mono">{claim.id}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">ประเภท</span>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{claim.type}</p>
                      <p className="text-sm text-gray-500">{claim.categoryName}</p>
                    </div>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">จำนวนเงิน</span>
                    <span className="text-2xl font-bold text-primary-600">
                      ฿{claim.amount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">วันที่ใช้บริการ</span>
                    <span className="font-medium text-gray-900">
                      {new Date(claim.serviceDate).toLocaleDateString('th-TH', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">วันที่ยื่นคำร้อง</span>
                    <span className="font-medium text-gray-900">
                      {new Date(claim.submittedDate).toLocaleDateString('th-TH', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-gray-600">
                      {claim.category === "training" ? "สถานที่" : "โรงพยาบาล"}
                    </span>
                    <span className="font-medium text-gray-900">
                      {claim.venue || claim.hospital}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  รายละเอียดเพิ่มเติม
                </h3>
                <p className="text-gray-700">{claim.description}</p>
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  สถานะการดำเนินการ
                </h3>
                <div className="space-y-4">
                  {claim.timeline.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          item.completed
                            ? "bg-green-500"
                            : "bg-gray-300"
                        }`}>
                          {item.completed ? (
                            <CheckCircle2 className="w-6 h-6 text-white" />
                          ) : (
                            <div className="w-3 h-3 bg-white rounded-full" />
                          )}
                        </div>
                        {index < claim.timeline.length - 1 && (
                          <div className={`w-0.5 h-12 ${
                            item.completed ? "bg-green-500" : "bg-gray-300"
                          }`} />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className={`font-medium ${
                          item.completed ? "text-gray-900" : "text-gray-500"
                        }`}>
                          {item.status}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {item.date !== "-" ? item.date : "รอดำเนินการ"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Approver Note */}
              {claim.approver && (
                <div className={`rounded-2xl p-6 border-2 ${
                  claim.status === "rejected"
                    ? "bg-red-50 border-red-200"
                    : "bg-blue-50 border-blue-200"
                }`}>
                  <div className="flex items-start gap-3">
                    <MessageCircle className={`w-6 h-6 flex-shrink-0 mt-1 ${
                      claim.status === "rejected" ? "text-red-600" : "text-blue-600"
                    }`} />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">
                        หมายเหตุจากผู้อนุมัติ
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        {claim.approver.name} - {claim.approver.position}
                      </p>
                      <p className="text-gray-700">{claim.approver.note}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Attachments */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  เอกสารแนบ
                </h3>
                <div className="space-y-3">
                  {claim.attachments.map((file, index) => (
                    <a
                      key={index}
                      href={file.url}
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
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24 space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">การดำเนินการ</h3>
                
                {claim.status === "pending" && (
                  <button className="w-full px-4 py-3 bg-red-50 text-red-600 border border-red-200 rounded-xl hover:bg-red-100 transition-colors">
                    ยกเลิกคำร้อง
                  </button>
                )}

                {claim.status === "rejected" && (
                  <Link
                    href="/benefits/submit"
                    className="block w-full px-4 py-3 bg-primary-600 text-white text-center font-medium rounded-xl hover:bg-primary-700 transition-colors"
                  >
                    ยื่นคำร้องใหม่
                  </Link>
                )}

                <button className="w-full px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                  พิมพ์รายละเอียด
                </button>

                <div className="pt-4 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">ต้องการความช่วยเหลือ?</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    หากมีคำถามเกี่ยวกับคำร้องนี้ สามารถติดต่อ HR ได้
                  </p>
                  <Link
                    href="/contact"
                    className="block w-full px-4 py-2 bg-gray-100 text-gray-700 text-center rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    ติดต่อ HR
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
