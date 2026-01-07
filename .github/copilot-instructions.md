# GitHub Copilot Instructions

## Project Overview
This is an **Employee Self-Service Hub** (ศูนย์รวมบริการพนักงาน) - a web application that transforms boring employee welfare pages into interactive tools powered by AI.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **UI**: Custom components (no UI library)

## Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── globals.css        # Global styles
│   ├── search/            # AI Policy Search page
│   ├── benefits/          # Benefit Tracker page
│   └── onboarding/        # Onboarding Roadmap page
├── components/
│   ├── landing/           # Landing page components
│   ├── ui/                # Reusable UI components
│   └── shared/            # Shared components
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
└── types/                 # TypeScript types
```

## Key Features
1. **AI Policy Search** - Natural language search for company policies (e.g., "ลาคลอดได้กี่วัน?")
2. **Benefit Tracker** - Track insurance, dental, and training budget claims
3. **Onboarding Roadmap** - Progress tracking for new employees

## Coding Conventions

### Components
- Use functional components with TypeScript
- Use `"use client"` directive for client components
- Export as default export
- Place component-specific types in the same file

### Styling
- Use Tailwind CSS utility classes
- Use custom color palette defined in `tailwind.config.ts`:
  - Primary: `primary-50` to `primary-900` (blue tones)
- Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- Use `hover:`, `focus:`, `active:` for states

### Naming Conventions
- Components: PascalCase (e.g., `HeroSection.tsx`)
- Utilities/hooks: camelCase (e.g., `useAuth.ts`)
- Types: PascalCase with descriptive names (e.g., `BenefitItem`)

### Language
- UI text should be in **Thai** (ภาษาไทย)
- Code comments can be in Thai or English
- Variable names and code should be in English

## Common Patterns

### Page Component
```tsx
import ComponentA from "@/components/ComponentA";

export default function PageName() {
  return (
    <main className="min-h-screen">
      <ComponentA />
    </main>
  );
}
```

### Client Component
```tsx
"use client";

import { useState } from "react";

interface Props {
  title: string;
}

export default function ComponentName({ title }: Props) {
  const [state, setState] = useState(false);
  
  return (
    <div className="p-4">
      {title}
    </div>
  );
}
```

### Icon Usage
```tsx
import { IconName } from "lucide-react";

<IconName className="w-5 h-5 text-gray-600" />
```

## Design Guidelines
- Use rounded corners: `rounded-lg`, `rounded-xl`, `rounded-2xl`
- Use shadows: `shadow-sm`, `shadow-lg`, `shadow-xl`
- Use gradients for primary elements: `bg-gradient-to-br from-primary-500 to-primary-700`
- Ensure responsive design for mobile-first approach
- Use smooth transitions: `transition-colors`, `transition-all duration-300`

## API Integration (Future)
- AI search will use OpenAI/Azure OpenAI for RAG
- Backend API will be REST-based
- Authentication will use NextAuth.js

## Do's and Don'ts

### Do's ✅
- Write clean, readable TypeScript code
- Use semantic HTML elements
- Add proper aria-labels for accessibility
- Handle loading and error states
- Use proper TypeScript types (avoid `any`)

### Don'ts ❌
- Don't use inline styles (use Tailwind instead)
- Don't hardcode colors (use theme colors)
- Don't skip error handling
- Don't use deprecated React patterns (e.g., class components)
- Don't ignore TypeScript errors
