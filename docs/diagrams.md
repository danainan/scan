# System Flow Diagrams

## Overall Screen Flow

```mermaid
graph TB
    Start([เริ่มต้น]) --> S1_0[1.0 Landing Page]
    
    %% From Landing Page
    S1_0 -->|ค้นหา AI| S2_0[2.0 AI Policy Search]
    S1_0 -->|คลิกสวัสดิการ| S3_0[3.0 Benefit Tracker]
    S1_0 -->|คลิก Onboarding| S4_0[4.0 Onboarding Roadmap]
    S1_0 -->|เข้าสู่ระบบ| S5_0[5.0 Login Page]
    
    %% AI Policy Search Flow
    S2_0 -->|คลิก card| S2_1[2.1 Policy Detail]
    S2_1 -->|Back| S2_0
    
    %% Benefit Flow
    S3_0 -->|ยื่นคำร้องใหม่| S3_1[3.1 Submit Claim]
    S3_0 -->|คลิกรายการ| S3_3[3.3 Claim Detail]
    S3_1 -->|ส่งคำร้อง| S3_2[3.2 Claim Confirmation]
    S3_1 -->|Cancel| S3_0
    S3_2 -->|ดูรายละเอียด| S3_3
    S3_2 -->|กลับหน้าหลัก| S3_0
    S3_3 -->|Back| S3_0
    
    %% Onboarding Flow
    S4_0 -->|คลิก task| S4_1[4.1 Task Detail]
    S4_1 -->|เสร็จแล้ว/Back| S4_0
    
    %% Authentication Flow
    S5_0 -->|Login สำเร็จ| S6_0[6.0 Dashboard]
    S5_0 -->|ลืมรหัสผ่าน| S5_1[5.1 Forgot Password]
    S5_0 -->|ลงทะเบียน| S5_2[5.2 Register]
    S5_1 -->|Back| S5_0
    S5_2 -->|ลงทะเบียนสำเร็จ| S5_3[5.3 Verify Email]
    S5_3 -->|ไปหน้า Login| S5_0
    
    %% Dashboard Connections
    S6_0 -->|Shortcuts| S2_0
    S6_0 -->|Shortcuts| S3_0
    S6_0 -->|Shortcuts| S4_0
    
    %% Styling
    classDef landing fill:#3b82f6,stroke:#1e40af,color:#fff
    classDef search fill:#10b981,stroke:#059669,color:#fff
    classDef benefit fill:#f59e0b,stroke:#d97706,color:#fff
    classDef onboarding fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef auth fill:#ef4444,stroke:#dc2626,color:#fff
    classDef dashboard fill:#06b6d4,stroke:#0891b2,color:#fff
    
    class S1_0 landing
    class S2_0,S2_1 search
    class S3_0,S3_1,S3_2,S3_3 benefit
    class S4_0,S4_1 onboarding
    class S5_0,S5_1,S5_2,S5_3 auth
    class S6_0 dashboard
```

---

## Scenario 1: พนักงานค้นหานโยบายบริษัท

```mermaid
sequenceDiagram
    actor สมชาย
    participant S1_0 as 1.0 Landing Page
    participant S2_0 as 2.0 AI Search
    participant S2_1 as 2.1 Policy Detail
    participant AI as AI Engine
    
    สมชาย->>S1_0: เข้าหน้าแรก
    สมชาย->>S2_0: พิมพ์ "ลาคลอดได้กี่วัน?"
    S2_0->>AI: ส่งคำถาม
    AI-->>S2_0: ส่งกลับผลลัพธ์ที่เกี่ยวข้อง
    S2_0-->>สมชาย: แสดงนโยบายที่เกี่ยวข้อง
    สมชาย->>S2_1: คลิกดูรายละเอียด
    S2_1-->>สมชาย: แสดงเนื้อหาเต็ม + แบบฟอร์ม
    สมชาย->>S2_1: ดาวน์โหลดแบบฟอร์ม
    Note over สมชาย,S2_1: ✅ สมชายได้ข้อมูลครบถ้วน
```

---

## Scenario 2: พนักงานติดตามสวัสดิการ

```mermaid
sequenceDiagram
    actor มานี
    participant S1_0 as 1.0 Landing Page
    participant S3_0 as 3.0 Benefit Tracker
    participant S3_1 as 3.1 Submit Claim
    participant S3_2 as 3.2 Confirmation
    participant S3_3 as 3.3 Claim Detail
    participant API as Backend API
    
    มานี->>S1_0: เข้าหน้าแรก
    มานี->>S3_0: คลิกเมนู "สวัสดิการ"
    S3_0-->>มานี: แสดงยอดคงเหลือ + ประวัติ
    มานี->>S3_1: คลิก "ยื่นคำร้องใหม่"
    มานี->>S3_1: กรอกข้อมูล + อัปโหลดเอกสาร
    S3_1->>API: ส่งคำร้อง
    API-->>S3_1: บันทึกสำเร็จ
    S3_1-->>S3_2: redirect
    S3_2-->>มานี: แสดงเลขคำร้อง + Timeline
    มานี->>S3_3: คลิก "ดูรายละเอียด"
    S3_3-->>มานี: แสดงสถานะ + เอกสาร
    Note over มานี,S3_3: ✅ มานียื่นคำร้องสำเร็จ
```

---

## Scenario 3: พนักงานใหม่ตรวจสอบ Onboarding

```mermaid
sequenceDiagram
    actor ดา
    participant S1_0 as 1.0 Landing Page
    participant S4_0 as 4.0 Onboarding Roadmap
    participant S4_1 as 4.1 Task Detail
    participant API as Backend API
    
    ดา->>S1_0: เข้าหน้าแรก (วันที่ 3)
    ดา->>S4_0: คลิกเมนู "Onboarding"
    S4_0-->>ดา: แสดง Progress (20%) + Task List
    Note over ดา: เห็น task ที่ต้องทำ<br/>และ deadline
    ดา->>S4_1: คลิก "ลงทะเบียนประกันสังคม"
    S4_1-->>ดา: แสดงรายละเอียด + Checklist
    ดา->>S4_1: อ่านคำแนะนำ
    ดา->>S4_1: ทำเครื่องหมาย "เสร็จแล้ว"
    S4_1->>API: อัปเดตสถานะ
    API-->>S4_1: บันทึกสำเร็จ
    S4_1-->>S4_0: กลับหน้า Roadmap
    S4_0-->>ดา: Progress เพิ่มเป็น 40%
    Note over ดา,S4_0: ✅ ดารู้ว่าต้องทำอะไรต่อ
```

---

## Authentication Flow

```mermaid
graph LR
    S5_0[5.0 Login] -->|Login สำเร็จ| S6_0[6.0 Dashboard]
    S5_0 -->|ลืมรหัสผ่าน| S5_1[5.1 Forgot Password]
    S5_0 -->|ลงทะเบียน| S5_2[5.2 Register]
    S5_1 -->|ส่งลิงก์สำเร็จ| S5_1_Success[แสดง Success Message]
    S5_1_Success -->|Back| S5_0
    S5_2 -->|ลงทะเบียนสำเร็จ| S5_3[5.3 Verify Email]
    S5_3 -->|ยืนยันแล้ว| S5_0
    S5_3 -->|ส่งอีเมลอีกครั้ง| S5_3
    
    classDef auth fill:#ef4444,stroke:#dc2626,color:#fff
    classDef success fill:#10b981,stroke:#059669,color:#fff
    classDef dashboard fill:#06b6d4,stroke:#0891b2,color:#fff
    
    class S5_0,S5_1,S5_2,S5_3 auth
    class S5_1_Success success
    class S6_0 dashboard
```

---

## User Journey Map

```mermaid
journey
    title พนักงานใช้งาน HR Hub ในแต่ละสถานการณ์
    section ค้นหานโยบาย
      เข้าหน้าแรก: 5: สมชาย
      พิมพ์คำถาม: 5: สมชาย
      ดูผลลัพธ์: 4: สมชาย
      คลิกดูรายละเอียด: 5: สมชาย
      ดาวน์โหลดฟอร์ม: 5: สมชาย
    section เบิกสวัสดิการ
      เข้าหน้าสวัสดิการ: 5: มานี
      ดูยอดคงเหลือ: 4: มานี
      ยื่นคำร้องใหม่: 3: มานี
      อัปโหลดเอกสาร: 3: มานี
      รับยืนยันคำร้อง: 5: มานี
    section Onboarding
      เข้าหน้า Roadmap: 5: ดา
      ดู Task List: 4: ดา
      เปิดดูรายละเอียด: 5: ดา
      ทำเครื่องหมายเสร็จ: 5: ดา
      เห็น Progress เพิ่ม: 5: ดา
```

---

## Component Architecture

```mermaid
graph TB
    subgraph "Landing Page (1.0)"
        Navbar
        Hero[Hero Section + AI Search]
        Features[Features Section]
        Preview[Benefit + Onboarding Preview]
        Footer
    end
    
    subgraph "AI Search Module (2.x)"
        SearchBar[Search Bar]
        Results[Search Results]
        PolicyDetail[Policy Detail View]
        AIChat[AI Chat Dialog]
    end
    
    subgraph "Benefits Module (3.x)"
        BenefitDash[Dashboard + Progress]
        ClaimForm[Claim Form]
        ClaimConfirm[Confirmation]
        ClaimDetail[Claim Detail]
    end
    
    subgraph "Onboarding Module (4.x)"
        RoadmapView[Roadmap View]
        TaskDetail[Task Detail]
        ChecklistComp[Checklist Component]
    end
    
    subgraph "Auth Module (5.x)"
        Login[Login Form]
        ForgotPwd[Forgot Password]
        Register[Register Form]
        VerifyEmail[Verify Email]
    end
    
    subgraph "Dashboard (6.0)"
        Welcome[Welcome Section]
        QuickStats[Quick Stats]
        RecentActivity[Recent Activities]
        Shortcuts[Feature Shortcuts]
    end
    
    %% Connections
    Navbar --> SearchBar
    Navbar --> BenefitDash
    Navbar --> RoadmapView
    Navbar --> Login
    
    Hero --> SearchBar
    Dashboard --> SearchBar
    Dashboard --> BenefitDash
    Dashboard --> RoadmapView
    
    Login --> Dashboard
    Register --> VerifyEmail
    VerifyEmail --> Login
    
    classDef component fill:#e0e7ff,stroke:#6366f1,color:#000
    class Navbar,Hero,Features,Preview,Footer,SearchBar,Results,PolicyDetail,AIChat,BenefitDash,ClaimForm,ClaimConfirm,ClaimDetail,RoadmapView,TaskDetail,ChecklistComp,Login,ForgotPwd,Register,VerifyEmail,Welcome,QuickStats,RecentActivity,Shortcuts component
```

---

## Data Flow Architecture

```mermaid
graph LR
    subgraph "Frontend (Next.js)"
        UI[React Components]
        State[State Management]
        Router[App Router]
    end
    
    subgraph "API Layer (Future)"
        API[REST API]
        Auth[Authentication]
    end
    
    subgraph "AI Services (Future)"
        OpenAI[OpenAI API]
        RAG[RAG Pipeline]
        Vector[Vector DB]
    end
    
    subgraph "Backend (Future)"
        DB[(Database)]
        Storage[File Storage]
    end
    
    UI --> State
    State --> Router
    Router --> API
    API --> Auth
    API --> OpenAI
    OpenAI --> RAG
    RAG --> Vector
    API --> DB
    API --> Storage
    
    classDef frontend fill:#3b82f6,stroke:#1e40af,color:#fff
    classDef backend fill:#10b981,stroke:#059669,color:#fff
    classDef ai fill:#8b5cf6,stroke:#7c3aed,color:#fff
    
    class UI,State,Router frontend
    class API,Auth,DB,Storage backend
    class OpenAI,RAG,Vector ai
```
