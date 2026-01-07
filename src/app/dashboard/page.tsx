"use client";

import { useState } from "react";
import { 
  Users, 
  Search, 
  Calendar, 
  TrendingUp, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  FileText,
  Heart,
  GraduationCap,
  ArrowRight,
  Bell,
  Settings,
  LogOut
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const [userName] = useState("สมชาย ใจดี");

  // Mock data
  const stats = [
    {
      title: "สวัสดิการคงเหลือ",
      value: "฿45,000",
      subtitle: "จาก ฿50,000",
      icon: Heart,
      color: "bg-green-500",
      trend: "+10%",
    },
    {
      title: "งานรอดำเนินการ",
      value: "3",
      subtitle: "งาน",
      icon: Clock,
      color: "bg-yellow-500",
      trend: "-2",
    },
    {
      title: "อบรมเดือนนี้",
      value: "2",
      subtitle: "หลักสูตร",
      icon: GraduationCap,
      color: "bg-blue-500",
      trend: "+1",
    },
    {
      title: "อัตราทำงานเสร็จ",
      value: "85%",
      subtitle: "งานทั้งหมด",
      icon: TrendingUp,
      color: "bg-purple-500",
      trend: "+5%",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "claim",
      title: "คำขอเบิกสวัสดิการถูกอนุมัติ",
      description: "ค่าทันตกรรม ฿3,500",
      time: "2 ชั่วโมงที่แล้ว",
      icon: CheckCircle2,
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: 2,
      type: "task",
      title: "งาน Onboarding ใกล้ครบกำหนด",
      description: "ลงทะเบียนประกันสังคม - เหลือ 2 วัน",
      time: "5 ชั่วโมงที่แล้ว",
      icon: AlertCircle,
      iconColor: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      id: 3,
      type: "policy",
      title: "นโยบายใหม่ถูกเผยแพร่",
      description: "แนวทางการทำงานจากที่บ้าน (Work from Home)",
      time: "1 วันที่แล้ว",
      icon: FileText,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      type: "training",
      title: "อบรมใหม่สำหรับคุณ",
      description: "หลักสูตร Data Analytics Fundamentals",
      time: "2 วันที่แล้ว",
      icon: GraduationCap,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  const quickActions = [
    {
      title: "ค้นหานโยบาย",
      description: "ค้นหาด้วย AI",
      icon: Search,
      href: "/search",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "เบิกสวัสดิการ",
      description: "ยื่นคำขอใหม่",
      icon: Heart,
      href: "/benefits/submit",
      color: "from-green-500 to-green-600",
    },
    {
      title: "งาน Onboarding",
      description: "ดูความคืบหน้า",
      icon: CheckCircle2,
      href: "/onboarding",
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "ตารางอบรม",
      description: "ดูหลักสูตร",
      icon: Calendar,
      href: "/training",
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "อบรม: Modern Web Development",
      date: "15 ม.ค. 2567",
      time: "09:00 - 16:00 น.",
      location: "ห้องประชุม A",
    },
    {
      id: 2,
      title: "ตรวจสุขภาพประจำปี",
      date: "20 ม.ค. 2567",
      time: "08:00 - 12:00 น.",
      location: "ชั้น 1 อาคาร B",
    },
    {
      id: 3,
      title: "งานเลี้ยงสังสรรค์ประจำเดือน",
      date: "25 ม.ค. 2567",
      time: "18:00 - 21:00 น.",
      location: "ร้านอาหาร Sky Lounge",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-800">HR Hub</span>
            </Link>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <Link
                href="/login"
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">ออกจากระบบ</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            สวัสดี, {userName} 👋
          </h1>
          <p className="text-gray-600">
            ยินดีต้อนรับสู่ HR Hub - ศูนย์รวมบริการพนักงาน
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-green-600">
                    {stat.trend}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </h3>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            เข้าถึงด่วน
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  href={action.href}
                  className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all mt-2" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  กิจกรรมล่าสุด
                </h2>
                <Link
                  href="/activities"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  ดูทั้งหมด
                </Link>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={activity.id}
                      className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className={`${activity.bgColor} p-3 rounded-xl flex-shrink-0 h-fit`}>
                        <Icon className={`w-5 h-5 ${activity.iconColor}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {activity.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-1">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                กิจกรรมที่จะมาถึง
              </h2>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="p-4 border-l-4 border-primary-500 bg-primary-50 rounded-r-xl hover:bg-primary-100 transition-colors"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {event.title}
                    </h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {event.date}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        📍 {event.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/calendar"
                className="block w-full mt-4 px-4 py-2 text-center text-sm text-primary-600 hover:text-primary-700 font-medium border-2 border-primary-200 hover:border-primary-300 rounded-xl transition-colors"
              >
                ดูปฏิทินทั้งหมด
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
