# RGIE AI Platform - Frontend Architecture

A premium, production-ready AI SaaS frontend built with Next.js 15+, TypeScript, and Tailwind CSS.

## 📋 Quick Links
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Components Overview](#components-overview)
- [Pages Structure](#pages-structure)
- [Styling & Theme](#styling--theme)
- [State Management](#state-management)
- [Best Practices](#best-practices)

---

## 📂 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Landing page
│   ├── (auth)/                  # Authentication group
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   ├── (dashboard)/             # User dashboard group
│   │   ├── dashboard/           # Main dashboard
│   │   ├── ai-assistant/        # AI chat interface
│   │   ├── documents/           # Document library
│   │   ├── projects/            # Project management
│   │   ├── billing/             # Billing & subscription
│   │   ├── settings/            # User settings
│   │   └── templates/           # Template management
│   ├── admin/                   # Admin dashboard
│   │   ├── analytics/
│   │   ├── users/
│   │   ├── subscriptions/
│   │   ├── templates/
│   │   └── knowledge-base/
│   ├── pricing/                 # Pricing page
│   ├── privacy/                 # Privacy policy
│   ├── terms/                   # Terms of service
│   ├── contact/                 # Contact page
│   └── globals.css              # Global styles
│
├── components/
│   ├── ui/                      # Shadcn/UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── spinner.tsx
│   │   ├── progress.tsx
│   │   ├── badge-enhanced.tsx
│   │   ├── slider.tsx
│   │   ├── switch.tsx
│   │   ├── checkbox.tsx
│   │   ├── toggle.tsx
│   │   ├── scroll-area.tsx
│   │   ├── command.tsx
│   │   └── ... more UI components
│   │
│   ├── forms/                   # Form components
│   │   ├── FormComponents.tsx   # Base form components
│   │   ├── FormFields.tsx       # Pre-built form fields
│   │   └── FormWrapper.tsx      # Form wrapper with submission
│   │
│   ├── auth/                    # Authentication components
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── ForgotPasswordForm.tsx
│   │   └── ResetPasswordForm.tsx
│   │
│   ├── layouts/                 # Layout components
│   │   ├── AuthShell.tsx
│   │   ├── PublicShell.tsx
│   │   ├── DashboardShell.tsx
│   │   ├── DashboardSidebar.tsx
│   │   ├── DashboardTopbar.tsx
│   │   ├── EnhancedSidebar.tsx
│   │   ├── EnhancedTopbar.tsx
│   │   ├── EnhancedDashboardShell.tsx
│   │   └── Footer.tsx
│   │
│   ├── chat/                    # AI chat components
│   │   └── ChatInterface.tsx    # Chat and conversations UI
│   │
│   ├── documents/               # Document components
│   │   └── DocumentLibrary.tsx
│   │
│   ├── projects/                # Project components
│   │   └── ProjectsUI.tsx
│   │
│   ├── billing/                 # Billing components
│   │   ├── PricingPage.tsx
│   │   └── BillingOverview.tsx
│   │
│   ├── admin/                   # Admin components
│   │   ├── AdminAnalytics.tsx
│   │   └── AdminUsers.tsx
│   │
│   ├── dashboard/               # Dashboard components
│   │   ├── KnowledgeBase.tsx
│   │   └── TemplatesUI.tsx
│   │
│   ├── settings/                # Settings components
│   │   └── SettingsPage.tsx
│   │
│   ├── shared/                  # Shared/utility components
│   │   ├── EmptyState.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── StatCard.tsx
│   │   └── Toaster.tsx
│   │
│   └── providers/               # Context providers
│       ├── Providers.tsx        # Root providers
│       └── ThemeContext.tsx     # Theme provider
│
├── hooks/                       # Custom React hooks
│   └── useAuthRedirect.ts
│
├── lib/                         # Utilities and helpers
│   └── utils.ts
│
├── store/                       # Zustand stores
│   ├── authStore.ts            # Auth state management
│   └── uiStore.ts              # UI state management
│
├── services/                    # API and service layer
│   ├── api/
│   │   ├── client.ts           # Axios instance
│   │   ├── admin.service.ts
│   │   ├── auth.service.ts
│   │   ├── billing.service.ts
│   │   ├── chat.service.ts
│   │   ├── document.service.ts
│   │   ├── project.service.ts
│   │   ├── template.service.ts
│   │   ├── upload.service.ts
│   │   └── voice.service.ts
│   └── auth/
│       └── auth.service.ts
│
├── types/                       # TypeScript types
│   └── index.ts
│
├── constants/                   # Constants and mock data
│   └── mockData.ts
│
└── utils/                       # Utility functions
    └── ... utility files
```

---

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

---

## 🧩 Components Overview

### UI Components

All UI components use Shadcn/UI and are customized with the Emerald color scheme:

- **Button** - Multiple variants and sizes
- **Input** - Text input with validation
- **Card** - Reusable card container
- **Dialog** - Modal dialogs
- **Spinner** - Loading spinner
- **Progress** - Progress bar
- **Badge** - Status badges
- **Tabs** - Tabbed interface
- **Table** - Data table
- **Slider** - Range slider
- **Switch** - Toggle switch
- **Checkbox** - Checkbox input
- **Toggle** - Toggle button
- **ScrollArea** - Scrollable area
- **Command** - Command palette/search

### Form Components

Pre-built form fields with validation:

- **TextField** - Text input field
- **TextAreaField** - Textarea field
- **SelectField** - Dropdown select
- **SwitchField** - Toggle switch field
- **CheckboxField** - Checkbox field
- **FormWrapper** - Form submission wrapper

### Layout Components

- **EnhancedDashboardShell** - Main dashboard layout
- **EnhancedSidebar** - Collapsible sidebar
- **EnhancedTopbar** - Top navigation bar
- **AuthShell** - Authentication page layout
- **PublicShell** - Public page layout

### Feature Components

- **ChatInterface** - AI chat with conversation sidebar
- **DocumentLibrary** - Document management UI
- **ProjectsUI** - Project management grid
- **PricingPage** - Pricing plans display
- **BillingOverview** - Subscription and billing info
- **AdminAnalytics** - Admin dashboard stats
- **AdminUsers** - User management table
- **KnowledgeBase** - Article browsing UI
- **TemplatesUI** - Template gallery
- **SettingsPage** - User settings form

---

## 📄 Pages Structure

### Public Pages
- `/` - Landing page
- `/pricing` - Pricing plans
- `/privacy` - Privacy policy
- `/terms` - Terms of service
- `/contact` - Contact form

### Authentication Pages
- `/login` - Login page
- `/register` - Registration page
- `/forgot-password` - Forgot password form
- `/reset-password` - Reset password form

### User Dashboard Pages
- `/dashboard` - Main dashboard
- `/dashboard/ai-assistant` - AI chat interface
- `/dashboard/documents` - Document library
- `/dashboard/projects` - Project management
- `/dashboard/billing` - Billing & subscription
- `/dashboard/settings` - User settings
- `/dashboard/templates` - Template library

### Admin Pages
- `/admin/analytics` - Analytics dashboard
- `/admin/users` - User management
- `/admin/subscriptions` - Subscription management
- `/admin/templates` - Template management
- `/admin/knowledge-base` - Knowledge base

---

## 🎨 Styling & Theme

### Color Scheme

- **Primary**: Emerald (`emerald-500`)
- **Background**: Slate (`slate-950`, `slate-900`)
- **Text**: Slate (`slate-100` - light, `slate-400` - secondary)
- **Accent**: Various (red, blue, amber)

### Dark/Light Mode

The app uses `next-themes` for dark/light mode support. Theme switching is handled via the ThemeContext:

```tsx
import { useAppTheme } from '@/components/providers/ThemeContext'

export function Component() {
  const { theme, setTheme, isDark } = useAppTheme()
  // Use theme here
}
```

### Tailwind CSS

Custom Tailwind configuration in `tailwind.config.ts` with:
- Extended colors matching the design
- Custom animations
- Responsive breakpoints

---

## 🗂️ State Management

### Auth Store (Zustand)

```tsx
import { useAuthStore } from '@/store/authStore'

export function Component() {
  const { user, isAuthenticated, logout } = useAuthStore()
  
  return (
    <div>
      {isAuthenticated && <p>Welcome {user?.fullName}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### UI Store (Zustand)

```tsx
import { useUIStore } from '@/store/uiStore'

export function Component() {
  const { sidebarOpen, setSidebarOpen, theme, setTheme } = useUIStore()
  
  return <div>Sidebar: {sidebarOpen ? 'Open' : 'Closed'}</div>
}
```

---

## 🔌 API Integration

All API calls go through services in `src/services/api/`:

```tsx
import { AuthService } from '@/services/api/auth.service'

// Usage
const response = await AuthService.signIn({ email, password })

// If response is null, authentication failed
if (!response) {
  // Handle error
}

// Access user data
console.log(response.user)
```

Available services:
- `AuthService` - Authentication
- `ChatService` - AI chat
- `DocumentService` - Documents
- `ProjectService` - Projects
- `BillingService` - Billing
- `TemplateService` - Templates
- `AdminService` - Admin operations
- `UploadService` - File uploads
- `VoiceService` - Voice I/O

---

## ✅ Best Practices

### 1. Component Organization
- Keep components small and focused
- Use compound components for related functionality
- Extract complex logic to custom hooks

### 2. Type Safety
- Always use TypeScript for type safety
- Define interfaces for props and API responses
- Use discriminated unions for complex states

### 3. Form Handling
- Use `react-hook-form` with `zod` validation
- Leverage pre-built FormFields for consistency
- Always show validation errors

### 4. Error Handling
- Use consistent error handling patterns
- Show user-friendly error messages
- Log errors for debugging

### 5. Performance
- Use `React.memo` for expensive components
- Implement pagination for large lists
- Lazy load components when appropriate
- Use `next/image` for optimized images

### 6. Accessibility
- Use semantic HTML
- Include ARIA labels where needed
- Ensure keyboard navigation works
- Test with screen readers

### 7. Responsive Design
- Mobile-first approach
- Test on various screen sizes
- Use Tailwind's responsive classes
- Test touch interactions

---

## 📦 Key Dependencies

- **Next.js 16.2.6** - React framework
- **React 19.2.4** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling
- **Shadcn/UI** - Component library
- **Framer Motion** - Animations
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Next-themes** - Theme management
- **Sonner** - Toast notifications

---

## 🔐 Security Considerations

1. **Environment Variables** - Never commit secrets
2. **API Routes** - Validate all inputs server-side
3. **Authentication** - Use secure token storage
4. **CORS** - Configure appropriately
5. **CSP** - Set Content Security Policy headers
6. **SQL Injection** - Use parameterized queries
7. **XSS Prevention** - Sanitize user inputs

---

## 📊 Performance Tips

1. **Code Splitting** - Next.js does automatic code splitting
2. **Image Optimization** - Use next/image component
3. **Lazy Loading** - Load components on demand
4. **Caching** - Use appropriate cache headers
5. **Bundle Analysis** - Monitor bundle size

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
```

### Docker Compose

See `docker-compose.yml` for setup.

---

## 📝 License

MIT License - See LICENSE file for details

---

## 📞 Support

For issues and questions:
- Email: support@rgieai.com
- GitHub Issues: [Project Issues]
- Documentation: [Full Docs]

---

## 🎯 Future Enhancements

- [ ] WebSocket for real-time chat
- [ ] Advanced analytics dashboard
- [ ] Custom workflow builder
- [ ] Integration marketplace
- [ ] Mobile app (React Native)
- [ ] Desktop app (Tauri)
- [ ] AI model selection
- [ ] Custom branding options

---

**Built with ❤️ for engineering professionals**
