"use client";

import { useState } from "react";
import { ArrowLeft, Upload, X, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/landing/Navbar";

const benefitTypes = [
  { id: "insurance", name: "ประกันสุขภาพ", max: 100000 },
  { id: "dental", name: "ทันตกรรม", max: 10000 },
  { id: "training", name: "Training Budget", max: 30000 },
];

export default function SubmitClaimPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    type: "",
    amount: "",
    description: "",
    date: new Date().toISOString().split('T')[0],
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles([...files, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.type) {
      newErrors.type = "กรุณาเลือกประเภทสวัสดิการ";
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "กรุณากรอกจำนวนเงินที่ถูกต้อง";
    }
    if (!formData.description) {
      newErrors.description = "กรุณากรอกรายละเอียด";
    }
    if (files.length === 0) {
      newErrors.files = "กรุณาอัปโหลดเอกสาร/ใบเสร็จอย่างน้อย 1 ไฟล์";
    }

    // Check max amount
    if (formData.type && formData.amount) {
      const selectedBenefit = benefitTypes.find((b) => b.id === formData.type);
      if (selectedBenefit && parseFloat(formData.amount) > selectedBenefit.max) {
        newErrors.amount = `จำนวนเงินเกินวงเงินสูงสุด (฿${selectedBenefit.max.toLocaleString()})`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/benefits/confirm?id=new-claim-123");
    }, 2000);
  };

  const selectedBenefit = benefitTypes.find((b) => b.id === formData.type);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/benefits"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าสวัสดิการ</span>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              ยื่นคำร้องเบิกจ่าย
            </h1>
            <p className="text-gray-600">
              กรอกข้อมูลและอัปโหลดเอกสารเพื่อยื่นคำร้อง
            </p>
          </div>

          {/* Info Alert */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">ข้อมูลที่ควรทราบ:</p>
              <ul className="space-y-1 ml-4">
                <li>• กรุณายื่นคำร้องภายใน 30 วันหลังจากใช้บริการ</li>
                <li>• เอกสารต้องเป็นไฟล์ PDF, JPG หรือ PNG ขนาดไม่เกิน 5 MB</li>
                <li>• ระยะเวลาพิจารณาประมาณ 3-5 วันทำการ</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            {/* Benefit Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ประเภทสวัสดิการ <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-primary-100 outline-none transition-all ${
                  errors.type ? "border-red-300" : "border-gray-200 focus:border-primary-500"
                }`}
              >
                <option value="">เลือกประเภทสวัสดิการ</option>
                {benefitTypes.map((benefit) => (
                  <option key={benefit.id} value={benefit.id}>
                    {benefit.name} (วงเงินสูงสุด ฿{benefit.max.toLocaleString()})
                  </option>
                ))}
              </select>
              {errors.type && (
                <p className="text-red-500 text-sm mt-1">{errors.type}</p>
              )}
            </div>

            {/* Amount */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                จำนวนเงิน (บาท) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-primary-100 outline-none transition-all ${
                  errors.amount ? "border-red-300" : "border-gray-200 focus:border-primary-500"
                }`}
              />
              {selectedBenefit && (
                <p className="text-sm text-gray-500 mt-1">
                  วงเงินสูงสุด: ฿{selectedBenefit.max.toLocaleString()}
                </p>
              )}
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
              )}
            </div>

            {/* Date */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                วันที่ใช้บริการ <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                max={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 outline-none transition-all"
              />
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                รายละเอียด <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="อธิบายรายละเอียดการใช้บริการ..."
                rows={4}
                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-primary-100 outline-none transition-all resize-none ${
                  errors.description ? "border-red-300" : "border-gray-200 focus:border-primary-500"
                }`}
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
              )}
            </div>

            {/* File Upload */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                อัปโหลดเอกสาร/ใบเสร็จ <span className="text-red-500">*</span>
              </label>
              
              <div className={`border-2 border-dashed rounded-xl p-8 text-center ${
                errors.files ? "border-red-300 bg-red-50" : "border-gray-300 hover:border-primary-400 bg-gray-50"
              } transition-colors`}>
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">
                  คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  รองรับไฟล์ PDF, JPG, PNG (ขนาดไม่เกิน 5 MB)
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors cursor-pointer"
                >
                  เลือกไฟล์
                </label>
              </div>

              {errors.files && (
                <p className="text-red-500 text-sm mt-2">{errors.files}</p>
              )}

              {/* Uploaded Files */}
              {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {(file.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-3 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "กำลังส่ง..." : "ส่งคำร้อง"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
