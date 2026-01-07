# Employee Self-Service Hub with AI Knowledge Base (ศูนย์รวมบริการพนักงาน)

เปลี่ยนหน้าเว็บสวัสดิการพนักงานที่น่าเบื่อ ให้กลายเป็นเครื่องมือที่โต้ตอบได้

## 🎯 ฟีเจอร์เด่น

1. **AI Policy Search** - ช่องค้นหาที่พนักงานพิมพ์ถามเป็นภาษาคนได้ เช่น "ลาคลอดได้กี่วัน?" แล้วระบบจะดึงข้อมูลจากไฟล์ PDF นโยบายบริษัทมาแสดง (ใช้ AI Agent ช่วยทำ Web Scraping หรือจัดการ Markdown)

2. **Benefit Tracker** - แถบแสดงสถานะการเบิกจ่ายสวัสดิการ (Insurance, Dental, Training Budget)

3. **Onboarding Roadmap** - กราฟแสดงความคืบหน้าของพนักงานใหม่ว่าต้องทำอะไรบ้าง

---

## 👥 User Scenarios

### Scenario 1: พนักงานค้นหานโยบายบริษัท
**ตัวละคร:** สมชาย - พนักงานที่ทำงานมา 6 เดือน  
**ปัญหา:** ไม่แน่ใจว่าลาคลอดได้กี่วันและต้องส่งเอกสารอะไรบ้าง  
**Flow:**
1. เข้าหน้าแรก (Screen 1.0)
2. พิมพ์คำถาม "ลาคลอดได้กี่วัน?" ในช่องค้นหา AI
3. ระบบแสดงผลลัพธ์จากนโยบายที่เกี่ยวข้อง (Screen 2.0)
4. คลิกดูรายละเอียดเพิ่มเติมและดาวน์โหลดแบบฟอร์ม

### Scenario 2: พนักงานติดตามสวัสดิการ
**ตัวละคร:** มานี - พนักงานที่เพิ่งเบิกค่ารักษาพยาบาล  
**ปัญหา:** ต้องการตรวจสอบว่ายอดเบิกจ่ายเหลือเท่าไหร่และสถานะคำร้องเป็นอย่างไร  
**Flow:**
1. เข้าหน้าแรก (Screen 1.0)
2. คลิกเมนู "สวัสดิการ" (Screen 3.0)
3. ดูยอดคงเหลือและประวัติการเบิกจ่าย
4. คลิกยื่นคำร้องใหม่ (Screen 3.1)
5. อัปโหลดเอกสารและส่งคำร้อง (Screen 3.2)

### Scenario 3: พนักงานใหม่ตรวจสอบ Onboarding
**ตัวละคร:** ดา - พนักงานใหม่วันที่ 3  
**ปัญหา:** ไม่แน่ใจว่าต้องทำอะไรบ้างในช่วงทดลองงาน  
**Flow:**
1. เข้าหน้าแรก (Screen 1.0)
2. คลิกเมนู "Onboarding" (Screen 4.0)
3. ดู Roadmap และ checklist ของตัวเอง
4. คลิกแต่ละ task เพื่อดูรายละเอียด (Screen 4.1)
5. ทำเครื่องหมายว่าเสร็จแล้ว

---

## 📱 Screen Flow & List

### 1.0 Landing Page (หน้าแรก)
**หน้าที่:** แสดงภาพรวมของระบบและช่องค้นหา AI  
**Components:**
- Navbar พร้อม hamburger menu
- Hero Section พร้อมช่องค้นหา AI
- Features Section (แสดง 6 ฟีเจอร์)
- Benefit Preview
- Onboarding Preview
- Footer

**Actions:**
- ค้นหานโยบายผ่าน AI → ไป Screen 2.0
- คลิก "สวัสดิการ" → ไป Screen 3.0
- คลิก "Onboarding" → ไป Screen 4.0
- คลิก "เข้าสู่ระบบ" → ไป Screen 5.0

---

### 2.0 AI Policy Search (ค้นหานโยบาย)
**หน้าที่:** แสดงผลการค้นหานโยบายจาก AI  
**Components:**
- Search bar พร้อมประวัติการค้นหา
- ผลลัพธ์การค้นหาแบบ card
- Filter (หมวดหมู่นโยบาย)
- Suggested questions

**Actions:**
- คลิก card → ไป Screen 2.1 (รายละเอียดนโยบาย)
- ค้นหาใหม่ → รีเฟรชผลลัพธ์
- คลิก "Ask AI" → เปิด chat dialog

---

### 2.1 Policy Detail (รายละเอียดนโยบาย)
**หน้าที่:** แสดงรายละเอียดนโยบายแบบเต็ม  
**Components:**
- หัวข้อนโยบาย
- เนื้อหาจากไฟล์ PDF
- Related policies
- ปุ่มดาวน์โหลดแบบฟอร์ม
- ปุ่มถามคำถามเพิ่มเติม

**Actions:**
- ดาวน์โหลดเอกสาร → download PDF/Form
- คลิก "ถามคำถาม" → เปิด AI chat
- Back → กลับไป Screen 2.0

---

### 3.0 Benefit Tracker (ติดตามสวัสดิการ)
**หน้าที่:** แสดงภาพรวมสวัสดิการทั้งหมด  
**Components:**
- Progress bar สำหรับแต่ละประเภทสวัสดิการ
  - ประกันสุขภาพ
  - ทันตกรรม
  - Training Budget
- ประวัติการเบิกจ่ายล่าสุด
- ปุ่ม "ยื่นคำร้องใหม่"

**Actions:**
- คลิก "ยื่นคำร้องใหม่" → ไป Screen 3.1
- คลิกรายการเบิกจ่าย → ไป Screen 3.3 (รายละเอียด)

---

### 3.1 Submit Claim (ยื่นคำร้องเบิกจ่าย)
**หน้าที่:** ฟอร์มยื่นคำร้องเบิกสวัสดิการ  
**Components:**
- Dropdown เลือกประเภทสวัสดิการ
- Input จำนวนเงิน
- Input รายละเอียด
- Upload เอกสาร/ใบเสร็จ
- ปุ่ม "ส่งคำร้อง"

**Actions:**
- กรอกข้อมูลครบ → ส่งคำร้อง → ไป Screen 3.2 (Confirmation)
- Cancel → กลับไป Screen 3.0

---

### 3.2 Claim Confirmation (ยืนยันคำร้อง)
**หน้าที่:** แสดงผลการส่งคำร้องสำเร็จ  
**Components:**
- Success message
- เลขที่คำร้อง
- Timeline โดยประมาณ
- ปุ่ม "ดูรายละเอียด" และ "กลับหน้าหลัก"

**Actions:**
- คลิก "ดูรายละเอียด" → ไป Screen 3.3
- คลิก "กลับหน้าหลัก" → ไป Screen 3.0

---

### 3.3 Claim Detail (รายละเอียดคำร้อง)
**หน้าที่:** แสดงรายละเอียดคำร้องที่ส่งไป  
**Components:**
- เลขที่คำร้อง
- สถานะ (รอดำเนินการ/อนุมัติ/ปฏิเสธ)
- รายละเอียดที่ยื่น
- เอกสารที่แนบ
- Timeline การอนุมัติ
- หมายเหตุจาก HR (ถ้ามี)

**Actions:**
- ดาวน์โหลดเอกสาร
- Back → กลับไป Screen 3.0

---

### 4.0 Onboarding Roadmap (แผนการเริ่มงาน)
**หน้าที่:** แสดงความคืบหน้าการ onboarding  
**Components:**
- Progress bar รวม
- Timeline แสดงขั้นตอนทั้งหมด
- Task list พร้อมสถานะ (เสร็จ/กำลังทำ/รอทำ)
- Due date ของแต่ละ task

**Actions:**
- คลิก task → ไป Screen 4.1 (รายละเอียด task)
- ทำเครื่องหมายเสร็จแล้ว → อัปเดตสถานะ

---

### 4.1 Onboarding Task Detail (รายละเอียด Task)
**หน้าที่:** แสดงรายละเอียดของแต่ละ task  
**Components:**
- ชื่อ task
- คำอธิบายรายละเอียด
- เอกสารที่ต้องเตรียม
- วิดีโอ/ลิงก์อบรม (ถ้ามี)
- Checklist ย่อย
- ปุ่ม "ทำเครื่องหมายเสร็จแล้ว"

**Actions:**
- คลิก "เสร็จแล้ว" → อัปเดตสถานะ → กลับไป Screen 4.0
- Back → กลับไป Screen 4.0

---

### 5.0 Login Page (เข้าสู่ระบบ)
**หน้าที่:** หน้าล็อกอิน  
**Components:**
- Logo
- Input email
- Input password
- ปุ่ม "เข้าสู่ระบบ"
- ลิงก์ "ลืมรหัสผ่าน"
- ปุ่ม "ลงทะเบียน"

**Actions:**
- Login สำเร็จ → ไป Screen 6.0 (Dashboard)
- คลิก "ลืมรหัสผ่าน" → ไป Screen 5.1
- คลิก "ลงทะเบียน" → ไป Screen 5.2

---

### 5.1 Forgot Password (ลืมรหัสผ่าน)
**หน้าที่:** รีเซ็ตรหัสผ่าน  
**Components:**
- Input email
- ปุ่ม "ส่งลิงก์รีเซ็ต"

**Actions:**
- ส่งลิงก์สำเร็จ → แสดง success message
- Back → กลับไป Screen 5.0

---

### 5.2 Register Page (ลงทะเบียน)
**หน้าที่:** หน้าลงทะเบียนพนักงานใหม่  
**Components:**
- Input ชื่อ-นามสกุล
- Input รหัสพนักงาน
- Input email
- Input รหัสผ่าน
- Checkbox ยอมรับเงื่อนไข
- ปุ่ม "ลงทะเบียน"

**Actions:**
- ลงทะเบียนสำเร็จ → ส่ง verification email → ไป Screen 5.3
- Back → กลับไป Screen 5.0

---

### 5.3 Verify Email (ยืนยันอีเมล)
**หน้าที่:** แจ้งให้ยืนยันอีเมล  
**Components:**
- Success message
- คำแนะนำตรวจสอบอีเมล
- ปุ่ม "ส่งอีเมลอีกครั้ง"
- ปุ่ม "กลับหน้าหลัก"

---

### 6.0 User Dashboard (หน้าหลักผู้ใช้)
**หน้าที่:** Dashboard หลังล็อกอิน  
**Components:**
- Welcome message พร้อมชื่อผู้ใช้
- Quick stats (สวัสดิการคงเหลือ, task ที่ต้องทำ)
- Recent activities
- Shortcuts ไปยังฟีเจอร์สำคัญ
- Notifications/Alerts

**Actions:**
- คลิก stat cards → ไปยัง Screen ที่เกี่ยวข้อง
- คลิก notification → ดูรายละเอียด

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **AI:** OpenAI/Azure OpenAI (Future)
- **Auth:** NextAuth.js (Future)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page (Screen 1.0)
│   ├── globals.css        # Global styles
│   ├── search/            # AI Policy Search (Screen 2.x)
│   ├── benefits/          # Benefit Tracker (Screen 3.x)
│   ├── onboarding/        # Onboarding Roadmap (Screen 4.x)
│   ├── login/             # Authentication (Screen 5.x)
│   └── dashboard/         # User Dashboard (Screen 6.0)
├── components/
│   ├── landing/           # Landing page components
│   ├── ui/                # Reusable UI components
│   └── shared/            # Shared components
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
└── types/                 # TypeScript types
```