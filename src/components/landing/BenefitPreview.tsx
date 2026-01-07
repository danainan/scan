import { Heart, Stethoscope, GraduationCap, CheckCircle2 } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    name: "ประกันสุขภาพ",
    used: 25000,
    total: 100000,
    color: "bg-red-500",
    bgColor: "bg-red-50",
    textColor: "text-red-600",
  },
  {
    icon: Stethoscope,
    name: "ทันตกรรม",
    used: 3500,
    total: 10000,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    icon: GraduationCap,
    name: "Training Budget",
    used: 15000,
    total: 30000,
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
  },
];

const recentClaims = [
  { name: "ค่ารักษาพยาบาล", date: "15 ธ.ค. 2025", amount: 2500, status: "approved" },
  { name: "ค่าทันตกรรม", date: "10 ธ.ค. 2025", amount: 1500, status: "approved" },
  { name: "ค่าอบรม", date: "5 ธ.ค. 2025", amount: 5000, status: "pending" },
];

export default function BenefitPreview() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Benefit Tracker
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              ติดตามสวัสดิการของคุณ
              <span className="block text-gradient">แบบ Real-time</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              ดูยอดสวัสดิการคงเหลือ ประวัติการเบิกจ่าย และสถานะคำร้องทั้งหมดได้ในที่เดียว
              ไม่ต้องถาม HR อีกต่อไป
            </p>

            <ul className="space-y-4">
              {[
                "ดูยอดคงเหลือแบบ Real-time",
                "ส่งเบิกค่าใช้จ่ายออนไลน์",
                "แจ้งเตือนเมื่อคำร้องอนุมัติ",
                "ดาวน์โหลดใบเสร็จและเอกสาร",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Content - Preview Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              สวัสดิการของฉัน
            </h3>

            {/* Benefit Progress Bars */}
            <div className="space-y-6 mb-8">
              {benefits.map((benefit) => {
                const percentage = (benefit.used / benefit.total) * 100;
                return (
                  <div key={benefit.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 ${benefit.bgColor} rounded-lg flex items-center justify-center`}
                        >
                          <benefit.icon className={`w-5 h-5 ${benefit.textColor}`} />
                        </div>
                        <span className="font-medium text-gray-800">
                          {benefit.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {benefit.used.toLocaleString()} / {benefit.total.toLocaleString()} บาท
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${benefit.color} rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Claims */}
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                การเบิกล่าสุด
              </h4>
              <div className="space-y-3">
                {recentClaims.map((claim, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{claim.name}</p>
                      <p className="text-sm text-gray-500">{claim.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-800">
                        ฿{claim.amount.toLocaleString()}
                      </p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          claim.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {claim.status === "approved" ? "อนุมัติแล้ว" : "รอดำเนินการ"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
