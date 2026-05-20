# Component Library Documentation

## Form Components

### FormFields

Pre-built form fields with automatic validation:

```tsx
import { TextField, TextAreaField, SelectField, SwitchField, CheckboxField } from '@/components/forms/FormFields'

// Text Input
<TextField name="email" label="Email" placeholder="user@example.com" required />

// Text Area
<TextAreaField name="message" label="Message" rows={4} />

// Select Dropdown
<SelectField 
  name="plan" 
  label="Choose a plan"
  options={[
    { value: 'basic', label: 'Basic' },
    { value: 'pro', label: 'Pro' }
  ]}
/>

// Switch/Toggle
<SwitchField name="notifications" label="Enable notifications" />

// Checkbox
<CheckboxField name="terms" label="I agree to terms" />
```

### Complete Form Example

```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { FormWrapper } from '@/components/forms/FormWrapper'
import { TextField } from '@/components/forms/FormFields'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

export function LoginForm() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' }
  })

  return (
    <FormWrapper
      form={form}
      onSubmit={async (data) => {
        console.log(data)
      }}
      submitLabel="Sign in"
    >
      <TextField name="email" label="Email" />
      <TextField name="password" label="Password" type="password" />
    </FormWrapper>
  )
}
```

---

## UI Components

### Button

```tsx
import { Button } from '@/components/ui/button'

// Variants
<Button>Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>

// With icon
<Button className="gap-2">
  <Icon size={18} />
  Click me
</Button>

// Disabled
<Button disabled>Disabled</Button>
```

### Card

```tsx
import { Card } from '@/components/ui/card'

<Card className="p-6">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>
```

### Badge

```tsx
import { Badge } from '@/components/ui/badge-enhanced'

<Badge>Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="warning">Warning</Badge>
```

### Spinner

```tsx
import { Spinner } from '@/components/ui/spinner'

<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
```

### Progress

```tsx
import { Progress } from '@/components/ui/progress'

<Progress value={65} />
```

### Alert

```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'

<Alert variant="success">
  <AlertTitle>Success</AlertTitle>
  <AlertDescription>Your changes have been saved.</AlertDescription>
</Alert>
```

---

## Layout Components

### Enhanced Dashboard Shell

```tsx
import { EnhancedDashboardShell } from '@/components/layouts/EnhancedDashboardShell'

export default function Page() {
  return (
    <EnhancedDashboardShell isAdmin={false}>
      <div>Your content here</div>
    </EnhancedDashboardShell>
  )
}
```

### Public Shell

```tsx
import { PublicShell } from '@/components/layouts/PublicShell'

export default function Page() {
  return (
    <PublicShell>
      <div>Your content here</div>
    </PublicShell>
  )
}
```

---

## Feature Components

### Chat Interface

```tsx
import { ChatInterface, ConversationSidebar } from '@/components/chat/ChatInterface'

<div className="flex gap-4">
  <ConversationSidebar
    conversations={conversations}
    selectedId={selectedId}
    onSelect={handleSelect}
    onNew={handleNew}
  />
  <ChatInterface onSendMessage={handleMessage} />
</div>
```

### Document Library

```tsx
import { DocumentLibrary } from '@/components/documents/DocumentLibrary'

<DocumentLibrary 
  documents={documents}
  onUpload={handleUpload}
/>
```

### Projects UI

```tsx
import { ProjectsUI } from '@/components/projects/ProjectsUI'

<ProjectsUI 
  projects={projects}
  onCreateProject={handleCreate}
  onSelectProject={handleSelect}
/>
```

---

## Styling

### Common Patterns

```tsx
// Card with hover effect
<Card className="hover:shadow-lg hover:border-emerald-500/30 transition">
  Content
</Card>

// Badge status
<Badge variant={status === 'active' ? 'success' : 'secondary'}>
  {status}
</Badge>

// Responsive grid
<div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {items.map(item => <Card key={item.id}>{item.name}</Card>)}
</div>

// Empty state
<div className="flex flex-col items-center justify-center py-12">
  <Icon size={48} className="text-slate-600" />
  <p className="text-slate-400">No items found</p>
</div>
```

---

## Icons

Using Lucide React icons:

```tsx
import { Plus, Edit, Trash2, Save, Settings } from 'lucide-react'

<button><Plus size={20} /></button>
<button><Edit size={20} /></button>
<button><Trash2 size={20} /></button>
```

All icons support `size` and `className` props for customization.
