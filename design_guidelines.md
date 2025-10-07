# MateUp Design Guidelines

## Design Approach: Hybrid (Functional + Youthful)

**Strategy**: Blend productivity-focused clarity with vibrant, Gen Z-friendly aesthetics. Draw inspiration from modern student platforms like Notion, Discord, and Linear while maintaining approachable energy.

**Core Principle**: Professional enough for serious team matching, playful enough for university students.

---

## Color Palette

### Light Mode
- **Primary Brand**: 250 85% 55% (vibrant purple-blue for energy and trust)
- **Primary Hover**: 250 85% 48%
- **Background**: 0 0% 100% (clean white)
- **Surface**: 240 10% 98% (subtle warm gray)
- **Text Primary**: 240 10% 15%
- **Text Secondary**: 240 5% 45%
- **Border**: 240 10% 90%
- **Accent Success**: 142 76% 45% (for form submissions)

### Dark Mode
- **Primary Brand**: 250 85% 60%
- **Primary Hover**: 250 85% 68%
- **Background**: 240 10% 8%
- **Surface**: 240 8% 12%
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 240 5% 65%
- **Border**: 240 8% 20%

---

## Typography

**Font Stack**: 
- Primary: 'Pretendard', 'Inter', sans-serif (excellent Korean/English support)
- Use Google Fonts CDN for Inter as fallback

**Hierarchy**:
- Hero Headline: text-5xl md:text-6xl font-bold tracking-tight
- Section Headers: text-3xl md:text-4xl font-bold
- Subsections: text-xl md:text-2xl font-semibold
- Body: text-base leading-relaxed
- Form Labels: text-sm font-medium
- Captions: text-xs text-muted-foreground

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Form fields: gap-6
- Section padding: py-16 md:py-24
- Container padding: px-4 md:px-6 lg:px-8
- Card padding: p-6
- Button padding: px-6 py-3

**Container Strategy**:
- Max-width: max-w-7xl mx-auto
- Forms: max-w-2xl mx-auto
- Content: max-w-4xl mx-auto

---

## Component Library

### Navigation
- Fixed header with backdrop blur
- Logo + "관리자" link (subtle, top-right)
- Smooth scroll behavior for landing sections
- Mobile hamburger menu (if needed)

### Hero Section (Full-bleed)
- Height: min-h-[600px] md:min-h-[700px]
- Gradient background: Purple-blue to cyan gradient (diagonal)
- Bold headline: "완벽한 팀원을 찾는 가장 쉬운 방법"
- Subheading explaining anonymous reviews post-collaboration
- Primary CTA: "팀원 모집하기" (scroll to form)
- Hero illustration: Abstract team collaboration graphic (modern, minimal)

### Why MateUp Section
- 3-column grid (mobile: stack)
- Icon + Benefit cards with hover lift effect
- Benefits: "신뢰할 수 있는 팀원", "익명 평가 시스템", "빠른 매칭"
- Conversational copy targeting university students

### Team Recruitment Form
- Clean white/surface card with subtle shadow
- Section title: "팀원을 모집하세요"
- Fields: Organized in logical groups
  - Personal info (2-column on desktop): Name, Email
  - Academic info (2-column): School, Major, Student ID
  - Contact: Phone (full width)
  - Recruitment (full width): Multi-select chips for fields + custom input
  - Project (full width): Competition name, description textarea
- Submit button: Full-width, primary color
- Success state: Checkmark animation + confirmation message

### Team Application Form
- Mirror styling of recruitment form
- Section title: "팀에 지원하세요"
- Fields parallel to recruitment form structure
- Self-intro textarea with character count
- Same submission pattern

### Admin Access
- Subtle link in footer: "관리자 페이지" with lock icon
- Modal login overlay (not separate page)
- Simple fields: Username, Password
- Clean transition to admin dashboard

### Admin Dashboard
- Sidebar navigation: "팀원 모집", "팀 지원"
- Data tables with alternating row colors
- Column headers: All form fields
- Export functionality (CSV) - optional
- Real-time update indicator
- Logout in header

### Forms Design Pattern
- Consistent field styling across all forms
- Labels above inputs, required asterisks
- Focus states: 2px ring in primary color
- Error states: Red border + error message below
- Multi-select: Tag/chip interface with "+" to add custom
- Textareas: Min-height with resize vertical only

---

## Visual Elements

### Illustrations & Icons
- Use Heroicons (outline style) for UI icons
- Custom illustrations for hero: Team collaboration, diversity
- Icon backgrounds: Soft circular backgrounds in brand colors (10% opacity)

### Animations (Minimal)
- Form submission: Success checkmark fade-in
- Card hover: Gentle lift (translateY -2px) + shadow increase
- Page transitions: Smooth opacity fade
- NO scroll animations, parallax, or complex effects

### Images
- **Hero Section**: Yes - abstract illustration of diverse students collaborating (geometric, modern style)
- **Why MateUp Icons**: Icon set for each benefit
- **No photography** - keep it clean and illustrated

---

## Responsive Behavior

**Breakpoints**:
- Mobile: base (stack all columns)
- Tablet: md (2-column forms, 2-column benefits)
- Desktop: lg (full layout)

**Mobile Priorities**:
- Sticky CTA button at bottom
- Simplified navigation (hamburger)
- Full-width forms (single column)
- Reduced hero height: min-h-[500px]

---

## Key UX Patterns

1. **Progressive Disclosure**: Show relevant fields based on selections
2. **Immediate Feedback**: Success/error states on all actions
3. **Clear Hierarchy**: Visual weight guides users through forms
4. **Accessibility**: WCAG AA contrast, keyboard navigation, ARIA labels
5. **Data Persistence**: Clear indication when data is saved
6. **Korean-First**: All UI text in Korean, optimized Korean typography

**Tone**: Friendly, encouraging, professional but not stuffy - speaking to ambitious university students