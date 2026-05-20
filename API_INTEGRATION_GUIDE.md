# API Integration Guide

## Overview

The frontend is designed to work with a backend API. All API calls are handled through service classes in `src/services/api/`.

---

## Authentication Flow

### Login

```tsx
import { AuthService } from '@/services/api/auth.service'

const handleLogin = async (email: string, password: string) => {
  try {
    const response = await AuthService.signIn({ email, password })
    
    if (!response) {
      console.log('Invalid credentials')
      return
    }

    // Store token and redirect
    localStorage.setItem('token', response.token)
    window.location.href = '/dashboard'
  } catch (error) {
    console.error('Login failed:', error)
  }
}
```

### Registration

```tsx
const handleRegister = async (data: RegisterFormData) => {
  try {
    const response = await AuthService.signUp({
      fullName: data.fullName,
      email: data.email,
      password: data.password
    })

    if (response) {
      window.location.href = '/login'
    }
  } catch (error) {
    console.error('Registration failed:', error)
  }
}
```

### Logout

```tsx
import { useAuthStore } from '@/store/authStore'

const handleLogout = async () => {
  await AuthService.signOut()
  useAuthStore.getState().logout()
  window.location.href = '/login'
}
```

---

## API Services

### AuthService

```tsx
import { AuthService } from '@/services/api/auth.service'

// Sign in
const response = await AuthService.signIn({ email, password })

// Sign up
const response = await AuthService.signUp({ fullName, email, password })

// Sign out
await AuthService.signOut()

// Get current user
const user = await AuthService.getCurrentUser()

// Update profile
await AuthService.updateProfile({ fullName, company })

// Change password
await AuthService.changePassword({ currentPassword, newPassword })
```

### ChatService

```tsx
import { ChatService } from '@/services/api/chat.service'

// Send message
const response = await ChatService.sendMessage({
  conversationId: 'conv-123',
  message: 'What is RGIE compliance?'
})

// Get conversations
const conversations = await ChatService.getConversations()

// Create new conversation
const conv = await ChatService.createConversation({
  title: 'New Conversation'
})

// Get conversation history
const messages = await ChatService.getConversationHistory('conv-123')
```

### DocumentService

```tsx
import { DocumentService } from '@/services/api/document.service'

// Get all documents
const documents = await DocumentService.getDocuments()

// Upload document
const formData = new FormData()
formData.append('file', file)
const response = await DocumentService.uploadDocument(formData)

// Get document details
const doc = await DocumentService.getDocument('doc-123')

// Delete document
await DocumentService.deleteDocument('doc-123')

// Process OCR
await DocumentService.processOCR('doc-123')
```

### ProjectService

```tsx
import { ProjectService } from '@/services/api/project.service'

// Get all projects
const projects = await ProjectService.getProjects()

// Create project
const project = await ProjectService.createProject({
  title: 'New Project',
  description: 'Project description'
})

// Update project
await ProjectService.updateProject('proj-123', {
  title: 'Updated Title'
})

// Delete project
await ProjectService.deleteProject('proj-123')

// Get project details
const project = await ProjectService.getProject('proj-123')
```

### BillingService

```tsx
import { BillingService } from '@/services/api/billing.service'

// Get current subscription
const subscription = await BillingService.getCurrentSubscription()

// Get available plans
const plans = await BillingService.getPlans()

// Upgrade plan
await BillingService.upgradePlan('plan-pro')

// Get invoices
const invoices = await BillingService.getInvoices()

// Download invoice
const pdf = await BillingService.downloadInvoice('inv-123')

// Cancel subscription
await BillingService.cancelSubscription()
```

### TemplateService

```tsx
import { TemplateService } from '@/services/api/template.service'

// Get all templates
const templates = await TemplateService.getTemplates()

// Get template
const template = await TemplateService.getTemplate('tmpl-123')

// Create template
const template = await TemplateService.createTemplate({
  name: 'New Template',
  category: 'Assessment',
  content: '...'
})

// Use template
await TemplateService.useTemplate('tmpl-123', 'proj-123')
```

### AdminService

```tsx
import { AdminService } from '@/services/api/admin.service'

// Get analytics
const analytics = await AdminService.getAnalytics()

// Get all users
const users = await AdminService.getUsers()

// Get user details
const user = await AdminService.getUser('user-123')

// Update user
await AdminService.updateUser('user-123', { role: 'admin' })

// Suspend user
await AdminService.suspendUser('user-123')

// Get subscriptions
const subs = await AdminService.getSubscriptions()

// Update knowledge base
await AdminService.updateKnowledgeBase({
  title: 'Article Title',
  content: '...'
})
```

### UploadService

```tsx
import { UploadService } from '@/services/api/upload.service'

// Upload file
const response = await UploadService.uploadFile(file, {
  folder: 'documents',
  onProgress: (progress) => console.log(progress)
})

// Delete file
await UploadService.deleteFile(fileUrl)

// Get signed URL
const url = await UploadService.getSignedUrl('file-key')
```

### VoiceService

```tsx
import { VoiceService } from '@/services/api/voice.service'

// Text to speech
const audio = await VoiceService.textToSpeech({
  text: 'Hello world',
  language: 'en-US'
})

// Speech to text
const text = await VoiceService.speechToText(audioBlob)
```

---

## API Client Configuration

The API client is configured in `src/services/api/client.ts`:

```tsx
import axios from 'axios'

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle errors
client.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default client
```

---

## Error Handling

```tsx
try {
  const response = await AuthService.signIn(credentials)
} catch (error) {
  if (error.response?.status === 401) {
    console.log('Invalid credentials')
  } else if (error.response?.status === 429) {
    console.log('Too many requests')
  } else {
    console.log('Server error')
  }
}
```

---

## Request/Response Examples

### Login Request

```json
POST /api/auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Login Response

```json
{
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "fullName": "John Doe",
    "role": "user",
    "plan": "professional"
  },
  "token": "eyJhbGc...",
  "expiresIn": 3600
}
```

### Send Message Request

```json
POST /api/chat/messages
Content-Type: application/json
Authorization: Bearer token

{
  "conversationId": "conv-123",
  "message": "What is RGIE compliance?",
  "attachments": []
}
```

### Send Message Response

```json
{
  "id": "msg-123",
  "conversationId": "conv-123",
  "role": "assistant",
  "content": "RGIE (Règlement sur la sécurité électrique)...",
  "sources": ["RGIE 22-07", "AREI 52-12"],
  "timestamp": "2024-05-20T10:30:00Z"
}
```

---

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
```

---

## Rate Limiting

The API implements rate limiting:
- 100 requests per 15 minutes for authenticated users
- 10 requests per 15 minutes for unauthenticated users

When rate limited, the API returns 429 with `Retry-After` header.

---

## Pagination

List endpoints support pagination:

```tsx
const response = await DocumentService.getDocuments({
  page: 1,
  pageSize: 20,
  sort: 'createdAt:desc'
})

// Response structure
{
  data: [...],
  pagination: {
    page: 1,
    pageSize: 20,
    total: 156,
    totalPages: 8
  }
}
```

---

## File Uploads

```tsx
const handleUpload = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('folder', 'documents')

  try {
    const response = await UploadService.uploadFile(formData, {
      onProgress: (progress) => {
        console.log(`Upload progress: ${progress}%`)
      }
    })
    
    console.log('File uploaded:', response.url)
  } catch (error) {
    console.error('Upload failed:', error)
  }
}
```

---

## WebSocket (Real-time Chat)

For production, implement WebSocket for real-time chat:

```tsx
import { useEffect, useState } from 'react'

export function useChatSocket(conversationId: string) {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const ws = new WebSocket(
      `${process.env.NEXT_PUBLIC_WS_URL}/chat/${conversationId}`
    )

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data)
      setMessages(prev => [...prev, message])
    }

    return () => ws.close()
  }, [conversationId])

  return { messages }
}
```

---

## Testing API Calls

Use Mock Service Worker (MSW) for testing:

```tsx
import { setupServer } from 'msw/node'
import { rest } from 'msw'

const server = setupServer(
  rest.post('/api/auth/signin', (req, res, ctx) => {
    return res(
      ctx.json({
        user: { id: '123', email: 'test@test.com' },
        token: 'mock-token'
      })
    )
  })
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

---

## Best Practices

1. **Always handle errors** - Show user-friendly messages
2. **Use TypeScript** - Type your API responses
3. **Implement retry logic** - For failed requests
4. **Cache responses** - Use React Query or SWR
5. **Validate data** - On the frontend with Zod
6. **Log errors** - For debugging and monitoring
7. **Use environment variables** - Never hardcode URLs
8. **Handle loading states** - Show spinners during requests
9. **Implement pagination** - For large datasets
10. **Use interceptors** - For common headers/auth

---

## Troubleshooting

### 401 Unauthorized

- Token might be expired
- Token might be invalid
- Check localStorage for token
- Redirect to login

### 403 Forbidden

- User doesn't have permission
- Check user role
- Verify subscription status

### 500 Server Error

- Backend server error
- Check server logs
- Retry with exponential backoff

### CORS Error

- Configure CORS on backend
- Check environment variables
- Verify API URL

---

## Migration to Production API

When moving to production:

1. Update `NEXT_PUBLIC_API_URL` to production URL
2. Update authentication logic if needed
3. Implement proper token refresh logic
4. Add API versioning
5. Set up API monitoring
6. Configure rate limiting
7. Add request logging
8. Implement caching strategy

---

For more details, check the API service files in `src/services/api/`
