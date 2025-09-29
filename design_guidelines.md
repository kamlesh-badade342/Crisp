# AI Interview Assistant - Design Guidelines

## Design Approach: Professional Productivity Tool

**Selected Approach**: Design System - Material Design/Professional Dashboard  
**Justification**: This is a utility-focused productivity tool requiring efficient data display, clear information hierarchy, and consistent user patterns. Drawing inspiration from professional tools like Linear, Notion, and enterprise dashboards.

**Key Design Principles**:
- Clarity over decoration - every element serves a functional purpose
- Consistent interaction patterns across both tabs
- Efficient information scanning and data comprehension
- Professional, trustworthy appearance for interview contexts

## Core Design Elements

### Color Palette
**Primary Colors** (Dark Mode):
- Background: 220 13% 9% (deep charcoal)
- Surface: 220 13% 12% (elevated panels)
- Primary: 217 91% 60% (professional blue)
- Text Primary: 220 9% 95% (near white)
- Text Secondary: 220 9% 70% (muted)

**Primary Colors** (Light Mode):
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (pure white)
- Primary: 217 91% 50% (professional blue)
- Text Primary: 220 13% 15% (dark charcoal)
- Text Secondary: 220 9% 40% (medium gray)

**Accent Colors**:
- Success: 142 71% 45% (green for completed interviews)
- Warning: 38 92% 50% (orange for time warnings)
- Error: 0 84% 60% (red for failures/timeouts)

### Typography
**Font Family**: Inter (Google Fonts) - excellent for data-dense interfaces
- **Headings**: font-weight 600, sizes from text-lg to text-2xl
- **Body**: font-weight 400, text-sm to text-base
- **UI Elements**: font-weight 500, text-xs to text-sm
- **Code/Technical**: ui-monospace for any technical details

### Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8)
- **Micro spacing**: 2 units (8px) for tight spacing
- **Standard spacing**: 4 units (16px) for most UI elements  
- **Section spacing**: 6 units (24px) for component separation
- **Major spacing**: 8 units (32px) for main layout areas

### Component Library

**Core UI Elements**:
- **Tabs**: Clean horizontal tabs with subtle underline indicators
- **Cards**: Elevated surfaces with subtle shadows for candidate profiles
- **Buttons**: Primary (filled), secondary (outline), and text variants
- **Input Fields**: Consistent focus states with primary color borders

**Navigation**:
- **Tab Navigation**: Fixed header with Interview/Dashboard tabs
- **Breadcrumbs**: For navigating candidate details in dashboard
- **Back Actions**: Clear return paths from detailed views

**Forms**:
- **File Upload**: Drag-and-drop area with clear file type indicators
- **Chat Input**: Fixed bottom input with send button and character limits
- **Search**: Prominent search bar in dashboard with filter options

**Data Displays**:
- **Candidate Table**: Sortable columns (Name, Score, Status, Date)
- **Chat Messages**: Distinct styling for AI questions vs candidate answers
- **Progress Indicators**: Timer displays and interview progress bars
- **Score Displays**: Clear numerical scores with color-coded performance levels

**Overlays**:
- **Welcome Back Modal**: Centered modal for session restoration
- **Candidate Detail Modal**: Full-screen overlay for detailed candidate review
- **Confirmation Dialogs**: For critical actions like ending interviews early

### Animations
**Minimal Animation Strategy**:
- **Timer Countdown**: Smooth progress bar animations for question timers
- **Tab Transitions**: Subtle fade between Interview and Dashboard tabs
- **Loading States**: Simple skeleton screens for data loading
- **Hover Effects**: Subtle opacity changes on interactive elements only

**Avoid**: Complex transitions, excessive micro-interactions, or decorative animations that could distract from the interview process.

## Special Considerations

**Real-time Sync**: Visual indicators when data syncs between tabs
**Timer Urgency**: Progressive color changes as time expires (blue → orange → red)
**Interview Status**: Clear visual states for active, paused, and completed interviews
**Accessibility**: High contrast ratios, keyboard navigation, screen reader support
**Responsive Design**: Mobile-friendly chat interface, desktop-optimized dashboard tables

This design prioritizes **efficiency and professionalism** over visual flair, ensuring both interviewees and interviewers can focus on the core task without interface friction.