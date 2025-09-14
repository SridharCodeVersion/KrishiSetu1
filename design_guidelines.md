# KRISHI-SETU Design Guidelines

## Design Approach: Reference-Based Agricultural Dashboard
**Reference Inspiration**: Modern agriculture platforms like John Deere Operations Center, Climate FieldView, and sustainable farming dashboards with clean, data-focused interfaces.

**Design Principles**: 
- Farmer-first accessibility with clear visual hierarchy
- Trust through professional agricultural branding
- Efficiency-focused information density balanced with breathing room

## Core Design Elements

### A. Color Palette
**Primary Colors (Light/Dark Mode)**:
- Primary Green: `142 69% 45%` / `142 60% 55%` (agricultural growth, sustainability)
- Secondary Earth: `35 45% 35%` / `35 40% 40%` (soil, earthiness)
- Accent Amber: `45 95% 50%` / `45 90% 60%` (harvest, prosperity - use sparingly)

**Supporting Colors**:
- Success: `120 60% 45%` for positive indicators
- Warning: `35 85% 55%` for alerts
- Error: `0 70% 50%` for critical issues
- Neutral grays: `210 10% 25%` to `210 5% 95%` scale

### B. Typography
**Font Family**: Inter via Google Fonts CDN
- Headings: Inter Bold (font-weight: 700) - sizes 24px, 20px, 16px
- Body: Inter Regular (font-weight: 400) - 14px, 16px
- Data/Numbers: Inter Medium (font-weight: 500) - 12px, 14px

### C. Layout System
**Tailwind Spacing Units**: Consistent use of 2, 4, 6, 8 units
- Cards: `p-6` internal padding, `m-4` margins
- Sections: `py-8` vertical spacing
- Grid gaps: `gap-4` for tight layouts, `gap-6` for breathing room

### D. Component Library

**Navigation**: 
- Sidebar navigation with collapsible design
- Top header with user profile, notifications, and language toggle
- Breadcrumb navigation for deep features

**Core Dashboard Elements**:
- Feature cards in 3-4 column responsive grid
- Data visualization cards with charts and meters
- Status indicators with color-coded badges
- Progress bars for crop growth stages

**Forms & Inputs**:
- Clean input fields with agricultural icons
- File upload areas for disease detection images
- Toggle switches for settings and preferences

**Data Displays**:
- Weather widgets with forecast cards
- Market price tables with trend indicators
- Soil health meters with circular progress indicators
- Crop recommendation cards with sustainability scores

### E. Visual Enhancements

**Icons**: Heroicons CDN for UI elements, with agricultural-specific icons via Font Awesome
**Gradients**: Subtle green-to-earth gradients in hero sections and accent areas
**Shadows**: Soft shadows (`shadow-md`, `shadow-lg`) for card elevation
**Borders**: Rounded corners (`rounded-lg`) for modern feel

## Images Section

**Dashboard Cards**: Small 64x64px icons representing each feature (tractor, plant, weather, etc.)
**Disease Detection**: Placeholder crop/leaf images for AI analysis examples
**Weather Section**: Weather condition icons (sun, rain, clouds)
**No Large Hero Image**: This is a utility dashboard focused on functionality over marketing appeal

## Accessibility & Responsive Design

**Dark Mode**: Complete implementation across all components with appropriate contrast ratios
**Mobile-First**: Responsive grid that collapses to single column on mobile
**Language Support**: RTL-ready layout structure for multilingual implementation
**Touch-Friendly**: Minimum 44px touch targets for mobile farming use