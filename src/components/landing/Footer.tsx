import { Users, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  product: [
    { name: "ค้นหานโยบาย", href: "/search" },
    { name: "สวัสดิการ", href: "/benefits" },
    { name: "Onboarding", href: "/onboarding" },
    { name: "เอกสาร", href: "/documents" },
  ],
  support: [
    { name: "ศูนย์ช่วยเหลือ", href: "/help" },
    { name: "คำถามที่พบบ่อย", href: "/faq" },
    { name: "ติดต่อ HR", href: "/contact" },
    { name: "รายงานปัญหา", href: "/report" },
  ],
  company: [
    { name: "เกี่ยวกับเรา", href: "/about" },
    { name: "ข่าวสาร", href: "/news" },
    { name: "ร่วมงานกับเรา", href: "/careers" },
    { name: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">HR Hub</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              ศูนย์รวมบริการพนักงานที่ขับเคลื่อนด้วย AI
              ช่วยให้การจัดการสวัสดิการและนโยบายง่ายขึ้น
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <span>hr@company.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <span>02-xxx-xxxx</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-400" />
                <span>กรุงเทพมหานคร, ประเทศไทย</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">ผลิตภัณฑ์</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">สนับสนุน</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">บริษัท</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 HR Hub. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-300">
              ข้อกำหนดการใช้งาน
            </Link>
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-300">
              นโยบายความเป็นส่วนตัว
            </Link>
            <Link href="/cookies" className="text-sm text-gray-500 hover:text-gray-300">
              นโยบาย Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
