import { Check, Circle } from "lucide-react";

const onboardingSteps = [
  {
    title: "ส่งเอกสารเริ่มงาน",
    description: "สำเนาบัตรประชาชน, สำเนาทะเบียนบ้าน, รูปถ่าย",
    status: "completed",
    dueDate: "วันที่ 1",
  },
  {
    title: "อบรม Company Culture",
    description: "เรียนรู้วัฒนธรรมองค์กรและค่านิยมของบริษัท",
    status: "completed",
    dueDate: "วันที่ 1-2",
  },
  {
    title: "ตั้งค่าอุปกรณ์ IT",
    description: "รับคอมพิวเตอร์, ตั้งค่า Email และระบบต่างๆ",
    status: "current",
    dueDate: "วันที่ 3",
  },
  {
    title: "พบ Mentor",
    description: "แนะนำตัวกับ Mentor และวางแผนการทำงาน",
    status: "pending",
    dueDate: "วันที่ 4-5",
  },
  {
    title: "อบรมความปลอดภัย",
    description: "เรียนรู้กฎระเบียบด้านความปลอดภัยในที่ทำงาน",
    status: "pending",
    dueDate: "วันที่ 7",
  },
  {
    title: "ประเมินผลช่วงทดลองงาน",
    description: "รับ Feedback และวางแผนการพัฒนา",
    status: "pending",
    dueDate: "เดือนที่ 3",
  },
];

export default function OnboardingPreview() {
  const completedSteps = onboardingSteps.filter(
    (step) => step.status === "completed"
  ).length;
  const progress = (completedSteps / onboardingSteps.length) * 100;

  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-primary-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Preview Card */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8">
              {/* Progress Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Onboarding Progress
                  </h3>
                  <p className="text-sm text-gray-500">สวัสดี! ยินดีต้อนรับพนักงานใหม่</p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-primary-600">
                    {Math.round(progress)}%
                  </span>
                  <p className="text-sm text-gray-500">เสร็จแล้ว</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-8">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex gap-4 p-4 rounded-xl transition-colors ${
                      step.status === "current"
                        ? "bg-primary-50 border border-primary-200"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {/* Status Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {step.status === "completed" ? (
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : step.status === "current" ? (
                        <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center animate-pulse">
                          <Circle className="w-3 h-3 text-white fill-white" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4
                          className={`font-medium ${
                            step.status === "completed"
                              ? "text-gray-500 line-through"
                              : step.status === "current"
                              ? "text-primary-700"
                              : "text-gray-800"
                          }`}
                        >
                          {step.title}
                        </h4>
                        <span className="text-xs text-gray-400 flex-shrink-0">
                          {step.dueDate}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Onboarding Roadmap
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              เริ่มต้นงานใหม่
              <span className="block text-gradient">อย่างมั่นใจ</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              ไม่พลาดทุกขั้นตอนสำคัญในการเริ่มงาน ด้วย Roadmap ที่ชัดเจน
              พร้อมแจ้งเตือนและ Checklist ที่ช่วยให้คุณทำงานได้อย่างมีประสิทธิภาพตั้งแต่วันแรก
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="text-3xl font-bold text-primary-600">30</div>
                <div className="text-gray-600 mt-1">วันทดลองงาน</div>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="text-3xl font-bold text-green-600">6</div>
                <div className="text-gray-600 mt-1">ขั้นตอนหลัก</div>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="text-3xl font-bold text-purple-600">1</div>
                <div className="text-gray-600 mt-1">Mentor ประจำตัว</div>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="text-3xl font-bold text-orange-600">24/7</div>
                <div className="text-gray-600 mt-1">Support ตลอดเวลา</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
