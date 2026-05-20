# Quick Start Guide

## 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

---

## Default Credentials (Development)

Use these for testing:
```
Email: user@mzrsoftware.com
Password: user1234
```

---

## Project Structure at a Glance

```
app/                  → Pages (Next.js App Router)
components/           → React components
  ├── ui/            → Shadcn/UI components
  ├── forms/         → Form components
  ├── layouts/       → Page layouts
  ├── auth/          → Auth forms
  ├── chat/          → Chat interface
  └── ...
services/api/        → API integrations
store/               → State management (Zustand)
types/               → TypeScript types
constants/           → Mock data & constants
```

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout with providers |
| `src/components/layouts/EnhancedDashboardShell.tsx` | Main dashboard wrapper |
| `src/store/authStore.ts` | Authentication state |
| `src/services/api/auth.service.ts` | Auth API calls |
| `tailwind.config.ts` | Tailwind configuration |
| `next.config.ts` | Next.js configuration |

---

## Common Tasks

### Add a New Page

1. Create folder in `src/app/`
2. Create `page.tsx`:
```tsx
export default function Page() {
  return <div>Page content</div>
}
```

### Add a New Component

1. Create file in `src/components/`
2. Use existing UI components:
```tsx
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function MyComponent() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  )
}
```

### Call an API

```tsx
import { AuthService } from '@/services/api/auth.service'

const response = await AuthService.signIn({ email, password })
```

### Use Theme

```tsx
import { useAppTheme } from '@/components/providers/ThemeContext'

const { isDark, setTheme } = useAppTheme()
```

### Use State Management

```tsx
import { useAuthStore } from '@/store/authStore'

const { user, isAuthenticated, logout } = useAuthStore()
```

---

## Color Scheme

- **Primary**: Emerald (`emerald-500`)
- **Background**: Slate (`slate-950`)
- **Text**: Slate (`slate-100` for light text)
- **Success**: Green
- **Error**: Red
- **Warning**: Amber

---

## NPM Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

---

## Debugging Tips

1. **Browser DevTools** - F12 or Cmd+Option+I
2. **Network Tab** - Check API calls
3. **Console** - Check for errors
4. **React DevTools** - Inspect components
5. **Zustand DevTools** - Check state

---

## Useful Extensions

- React Developer Tools
- Redux DevTools (works with Zustand)
- Tailwind CSS IntelliSense
- Thunder Client (API testing)

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| Port 3000 in use | `lsof -i :3000` and kill process |
| Module not found | Check import path (use `@/`) |
| Styles not applying | Clear `.next` folder and rebuild |
| Build fails | Run `npm install` again |
| API 401 | Check token in localStorage |

---

## Next Steps

1. ✅ Review the architecture docs
2. ✅ Explore component library
3. ✅ Check API integration guide
4. ✅ Connect to your backend
5. ✅ Customize branding
6. ✅ Deploy to production

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Shadcn/UI](https://ui.shadcn.com)
- [React Hook Form](https://react-hook-form.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

## Getting Help

Check these guides:
1. `FRONTEND_ARCHITECTURE.md` - Complete project structure
2. `COMPONENTS_GUIDE.md` - Component usage examples
3. `API_INTEGRATION_GUIDE.md` - API integration details
4. Inline code comments
5. Component storybook (when available)

---

**Happy coding! 🚀**
