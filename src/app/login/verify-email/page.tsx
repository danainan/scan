"use client";

import { useState, useEffect } from "react";
import { Users, Mail, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function VerifyEmailPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  // Mock email - in real app, get from route params or session
  const email = "your@company.com";

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleResend = async () => {
    setIsResending(true);
    setResendSuccess(false);

    // Simulate API call
    setTimeout(() => {
      setIsResending(false);
      setResendSuccess(true);
      setCountdown(60);
      setCanResend(false);
      
      // Hide success message after 3 seconds
      setTimeout(() => setResendSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
            <Users className="w-7 h-7 text-white" />
          </div>
          <span className="font-bold text-2xl text-gray-800">HR Hub</span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="text-center">
            {/* Icon */}
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
              <Mail className="w-10 h-10 text-primary-600" />
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-white">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              ยืนยันอีเมลของคุณ
            </h1>
            
            <p className="text-gray-600 mb-2">
              เราได้ส่งอีเมลยืนยันไปที่
            </p>
            <p className="text-primary-600 font-semibold text-lg mb-8">
              {email}
            </p>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                ขั้นตอนต่อไป
              </h3>
              <ol className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="font-semibold text-primary-600">1.</span>
                  <span>เปิดอีเมลที่คุณได้รับ</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-primary-600">2.</span>
                  <span>คลิกที่ลิงก์ "ยืนยันอีเมล"</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-primary-600">3.</span>
                  <span>คุณจะถูกนำไปยังหน้าเข้าสู่ระบบ</span>
                </li>
              </ol>
            </div>

            {/* Resend Success Message */}
            {resendSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-800 text-sm font-medium flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  ส่งอีเมลยืนยันอีกครั้งเรียบร้อยแล้ว
                </p>
              </div>
            )}

            {/* Resend Button */}
            <div className="space-y-4">
              <button
                onClick={handleResend}
                disabled={!canResend || isResending}
                className="w-full px-6 py-3 border-2 border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isResending
                  ? "กำลังส่ง..."
                  : canResend
                  ? "ส่งอีเมลยืนยันอีกครั้ง"
                  : `ส่งอีกครั้งได้ใน ${countdown} วินาที`}
              </button>

              {/* Additional Help */}
              <div className="text-sm text-gray-600">
                <p className="mb-2">ไม่พบอีเมล?</p>
                <ul className="space-y-1 text-xs">
                  <li>• ตรวจสอบโฟลเดอร์ Spam หรือ Junk</li>
                  <li>• ตรวจสอบว่าอีเมลถูกต้อง</li>
                  <li>• รออีก 2-3 นาที อีเมลอาจมาช้า</li>
                </ul>
              </div>
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">หรือ</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Link
                href="/login"
                className="block w-full px-6 py-3 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors text-center"
              >
                ไปหน้าเข้าสู่ระบบ
              </Link>
              <Link
                href="/"
                className="block text-gray-600 hover:text-gray-800 text-sm"
              >
                ← กลับหน้าแรก
              </Link>
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            ต้องการความช่วยเหลือ?{" "}
            <Link href="/support" className="text-primary-600 hover:text-primary-700 font-medium">
              ติดต่อฝ่ายสนับสนุน
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
