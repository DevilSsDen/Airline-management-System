# AirEase - Accessible Airline Management System ✈️

A colorful, fully accessible airline management system designed following WCAG 2.1 accessibility standards.

## 📁 Files Created (12 Files)

- **index.html** - Landing page with hero section ⭐ START HERE
- **login.html** - Login & Registration page
- **dashboard.html** - Home Dashboard
- **booking.html** - Flight Search & Booking
- **seat-selection.html** - Interactive Seat Selection
- **payment.html** - Payment & Confirmation
- **check-in.html** - Online Check-In (3-step process)
- **my-trips.html** - Trip Management (Upcoming, Past, Cancelled)
- **customer-support.html** - 24/7 Customer Support
- **styles.css** - Main stylesheet with accessibility features
- **accessibility.js** - JavaScript for accessibility toolbar
- **README.md** - Documentation

## 🚀 Getting Started

**Option 1: Start from Landing Page**
1. Open **index.html** in your web browser
2. Click "Get Started" to go to login or "View Demo" for dashboard

**Option 2: Direct Access**
1. Open **login.html** in your web browser
2. Click "Login" or "Register" (form validation included)
3. Explore the dashboard and book a flight
4. Select your seat and complete payment

**All Features Are Now Clickable!** ✅

## 🎨 Design Features

### Color Palette
- **Primary Blue**: #2563eb
- **Primary Orange**: #f97316
- **Primary Yellow**: #fbbf24
- **Primary Purple**: #a855f7

### Typography
- **Font**: Poppins (Google Fonts)
- **Sizes**: 14px (small), 16px (medium), 18px (large)

## ♿ Accessibility Features (WCAG 2.1 Compliant)

### Floating Accessibility Toolbar
Available on all pages with 5 controls:

1. **🎙️ Voice Assist** - Hover over elements to hear descriptions via speech synthesis
2. **🌗 High Contrast Mode** - Toggle high contrast colors for better visibility
3. **A-** Small Text - Reduce text size to 14px
4. **A** Medium Text - Default text size 16px
5. **A+** Large Text - Increase text size to 18px

### WCAG 2.1 Compliance

#### Perceivable
- ✅ High color contrast ratios (4.5:1 minimum)
- ✅ Text alternatives for all icons via ARIA labels
- ✅ Resizable text (3 size options)
- ✅ Color is not the only visual means of conveying information

#### Operable
- ✅ Full keyboard navigation (Tab, Shift+Tab, Enter, Space, Arrows)
- ✅ Minimum 48x48px touch targets
- ✅ Skip to main content links
- ✅ No keyboard traps
- ✅ Adequate time for form completion

#### Understandable
- ✅ Clear, consistent navigation across pages
- ✅ Form validation with accessible error messages
- ✅ Password visibility toggle
- ✅ Descriptive labels for all form inputs
- ✅ Live region announcements for dynamic content

#### Robust
- ✅ Semantic HTML5 elements
- ✅ ARIA roles, labels, and attributes
- ✅ Works with screen readers (NVDA, JAWS, VoiceOver)
- ✅ Valid HTML structure

## 📄 Complete Page Details

### 0. Landing Page (index.html) ⭐ NEW!
- Beautiful hero section with animated airplane
- Call-to-action buttons
- Feature showcase (6 feature cards)
- WCAG compliance badge
- Fully accessible with gradient backgrounds

### 1. Login & Registration (login.html)
- Tab-based interface for Login/Register
- Password visibility toggle (👁️/🙈)
- Social login options (Google, Facebook, Apple)
- Password strength requirements
- Remember me checkbox
- Form validation

### 2. Home Dashboard (dashboard.html)
- Welcome header with gradient
- 4 navigation cards:
  - 🛫 Book Flight
  - 🎫 Check-In
  - 🧳 My Trips
  - 🎧 Customer Support
- Travel statistics (trips, flights, countries, miles)
- Recent activity timeline
- Floating help button

### 3. Flight Booking (booking.html)
- Search form (From, To, Date, Class)
- Filter chips (Direct Only, Morning, Afternoon, Evening, Budget)
- Sort options
- 6 colorful flight cards with:
  - Airline logos
  - Route and times
  - Duration
  - Price
  - Features (WiFi, meals, baggage)
- Hover effects and animations

### 4. Seat Selection (seat-selection.html)
- Flight summary bar
- Voice guidance toggle
- Interactive seat map:
  - First Class (rows 1-2)
  - Business Class (rows 5-6)
  - Economy Class (rows 12-14)
- Color-coded seats:
  - 💺 Blue = Available
  - 💺 Gray = Occupied
  - 💺 Orange = Selected
  - 💺 Yellow = Extra Legroom (+$30)
- Seat legend
- Real-time price updates
- Order summary sidebar

### 5. Payment & Confirmation (payment.html)
- Payment method selection (Credit Card, PayPal, Apple Pay)
- Credit card form with auto-formatting
- 🔒 SSL security badge
- Contact information
- Order summary
- Animated confirmation modal with:
  - Bounce animation on success icon
  - Booking reference code
  - Download ticket option

### 6. Online Check-In (check-in.html) ⭐ NEW!
- 3-step check-in process with progress indicator
- Step 1: Find booking (reference + last name)
- Step 2: Confirm details (email, phone, emergency exit consent)
- Step 3: Boarding pass generated
- Live boarding pass preview with barcode
- Download/email boarding pass options
- Travel tips section with 4 helpful tips
- Orange/yellow gradient theme

### 7. My Trips (my-trips.html) ⭐ NEW!
- Tab navigation: Upcoming, Past, Cancelled trips
- **Upcoming Trips (3 trips):**
  - Flight cards with status badges (Confirmed, Check-in Open, Boarding Soon)
  - Action buttons: View Details, Check-In, Manage Booking
- **Past Trips (2 trips):**
  - Completed trips with reviews and receipts
- **Cancelled Trips (1 trip):**
  - Refund status information
- Sidebar with travel stats and loyalty program
- Search and filter functionality
- Quick actions panel

### 8. Customer Support (customer-support.html) ⭐ NEW!
- **Contact Form:**
  - Name, email, phone fields
  - Topic dropdown (7 categories)
  - Priority selector (Low, Medium, High)
  - Message textarea
  - File attachment option
- **FAQ Accordion:**
  - 5 expandable questions with detailed answers
  - Smooth expand/collapse animations
- **Quick Contact Cards:**
  - 📞 Phone support (24/7)
  - 💬 Live chat (simulation)
  - ✉️ Email support
  - 🌐 Social media links
- **Help Topics:**
  - 6 clickable topic cards
- **Accessibility Support:**
  - Dedicated section for accessibility services
  - Wheelchair, vision/hearing assistance
  - Service animal policies
- Orange/yellow gradient theme for warmth

## 🎯 Accessibility Testing

### Keyboard Navigation
- **Tab** - Navigate forward
- **Shift + Tab** - Navigate backward
- **Enter/Space** - Activate buttons
- **Arrow Keys** - Navigate seat grid

### Screen Reader Support
- Tested with NVDA, JAWS, VoiceOver
- ARIA live regions for announcements
- Proper heading hierarchy (h1-h6)
- Descriptive alt text and labels

### Touch Targets
- Minimum 48x48 pixels
- Adequate spacing
- Large, easy-to-tap buttons

## 💾 Local Storage

User preferences are saved:
- Text size preference
- High contrast mode
- Voice assist status
- Selected flight and seat

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📱 Responsive Design

All pages are fully responsive with:
- Mobile-first approach
- Flexible grids
- Breakpoint at 768px
- Touch-friendly on tablets and phones

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **JavaScript** - Vanilla JS (no frameworks)
- **Web Speech API** - Voice assist feature
- **Local Storage API** - Preference persistence
- **ARIA** - Accessibility attributes

## 🎓 Educational Use

This project demonstrates:
- Inclusive web design principles
- WCAG 2.1 Level AA compliance
- Accessible form design
- Keyboard navigation implementation
- Screen reader optimization
- High contrast design
- Responsive web development

## 📝 License

Educational project - Free to use and modify

---

**AirEase** - Making air travel accessible to everyone! ✈️♿
