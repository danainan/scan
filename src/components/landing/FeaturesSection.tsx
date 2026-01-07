import { Search, PieChart, Map, Bot, FileText, Shield } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "AI Policy Search",
    description:
      "ค้นหานโยบายด้วยภาษาธรรมชาติ เช่น \"ลาคลอดได้กี่วัน?\" ระบบจะดึงข้อมูลจาก PDF นโยบายมาตอบให้ทันที",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
  },
  {
    icon: PieChart,
    title: "Benefit Tracker",
    description:
      "ติดตามสถานะการเบิกจ่ายสวัสดิการ ทั้ง Insurance, Dental, Training Budget แบบ Real-time",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
  },
  {
    icon: Map,
    title: "Onboarding Roadmap",
    description:
      "กราฟแสดงความคืบหน้าของพนักงานใหม่ ว่าต้องทำอะไรบ้าง ไม่พลาดทุกขั้นตอนสำคัญ",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description:
      "ผู้ช่วย AI ที่พร้อมตอบคำถามเกี่ยวกับสวัสดิการและนโยบายบริษัทตลอด 24 ชั่วโมง",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
  },
  {
    icon: FileText,
    title: "Document Center",
    description:
      "ศูนย์รวมเอกสารสำคัญ ดาวน์โหลดแบบฟอร์มต่างๆ และส่งเอกสารออนไลน์ได้ง่ายๆ",
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-50",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "ข้อมูลทุกอย่างถูกเข้ารหัสและปลอดภัย เข้าถึงได้เฉพาะพนักงานที่มีสิทธิ์เท่านั้น",
    color: "from-slate-500 to-gray-600",
    bgColor: "bg-slate-50",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ฟีเจอร์ที่จะทำให้ชีวิตพนักงานง่ายขึ้น
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            รวมทุกบริการที่พนักงานต้องการไว้ในที่เดียว พร้อม AI ที่เข้าใจคำถามของคุณ
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div
                className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <feature.icon
                  className={`w-7 h-7 bg-gradient-to-r ${feature.color} bg-clip-text`}
                  style={{
                    stroke: `url(#gradient-${feature.title})`,
                  }}
                />
                <svg width="0" height="0">
                  <defs>
                    <linearGradient
                      id={`gradient-${feature.title}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
