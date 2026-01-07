"use client";

import { CheckCircle2, Download, Home, FileText } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/landing/Navbar";

export default function ClaimConfirmationPage() {
  const searchParams = useSearchParams();
  const claimId = searchParams.get("id") || "CLM-2024-001";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>

            {/* Message */}
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              ส่งคำร้องสำเร็จ!
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              เราได้รับคำร้องเบิกจ่ายของคุณเรียบร้อยแล้ว
            </p>

            {/* Claim ID */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <p className="text-sm text-gray-500 mb-2">เลขที่คำร้อง</p>
              <p className="text-2xl font-bold text-primary-600 mb-4 font-mono">
                {claimId}
              </p>
              <p className="text-sm text-gray-600">
                กรุณาเก็บเลขนี้ไว้เพื่อตรวจสอบสถานะ
              </p>
            </div>

            {/* Timeline */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center justify-center gap-2">
                <FileText className="w-5 h-5" />
                ขั้นตอนต่อไป
              </h3>
              <div className="space-y-4 text-left">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">ส่งคำร้อง</p>
                    <p className="text-sm text-gray-600">เสร็จสิ้นแล้ว</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">ตรวจสอบเอกสาร</p>
                    <p className="text-sm text-gray-600">ประมาณ 1-2 วันทำการ</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">อนุมัติ</p>
                    <p className="text-sm text-gray-600">ประมาณ 3-5 วันทำการ</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">โอนเงิน</p>
                    <p className="text-sm text-gray-600">ภายใน 7 วันหลังอนุมัติ</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8 text-left">
              <p className="text-sm text-yellow-900">
                <strong>หมายเหตุ:</strong> คุณจะได้รับอีเมลแจ้งเตือนเมื่อสถานะคำร้องมีการเปลี่ยนแปลง
                สามารถตรวจสอบสถานะได้ที่หน้าสวัสดิการตลอดเวลา
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/benefits/claim/${claimId}`}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                <FileText className="w-5 h-5" />
                <span>ดูรายละเอียด</span>
              </Link>
              <Link
                href="/benefits"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>กลับหน้าสวัสดิการ</span>
              </Link>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-2">
              มีคำถามเกี่ยวกับคำร้อง?
            </p>
            <Link
              href="/contact"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              ติดต่อฝ่าย HR
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
