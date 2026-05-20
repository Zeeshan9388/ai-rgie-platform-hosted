# Deployment Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- Git
- Docker (optional)

---

## Deployment Options

## Option 1: Vercel (Recommended)

Vercel is optimized for Next.js and offers the easiest deployment.

### Deploy Now

1. **Connect GitHub Repository**
   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Set Environment Variables**
   - Add your `.env` variables in Vercel dashboard
   - Project Settings → Environment Variables

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy

### Production URL
Your site will be live at: `your-project.vercel.app`

---

## Option 2: Docker + Cloud Run

### Build Docker Image

1. **Create Dockerfile** (if not exists):
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. **Build Image**
```bash
docker build -t rgie-platform .
```

3. **Test Locally**
```bash
docker run -p 3000:3000 rgie-platform
```

### Deploy to Google Cloud Run

```bash
# Authenticate
gcloud auth login

# Set project
gcloud config set project YOUR_PROJECT_ID

# Build and push
gcloud run deploy rgie-platform \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

## Option 3: AWS Amplify

### Setup

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Configure
amplify configure

# Initialize
amplify init

# Add hosting
amplify add hosting
# Select: Amplify Hosting

# Publish
amplify publish
```

---

## Option 4: DigitalOcean App Platform

1. Push code to GitHub
2. Go to DigitalOcean App Platform
3. Create new app → Connect GitHub
4. Select repository
5. Set environment variables
6. Deploy

---

## Pre-Deployment Checklist

- [ ] All environment variables set
- [ ] Tests passing (`npm run lint`)
- [ ] Build successful (`npm run build`)
- [ ] No console errors
- [ ] API URLs point to production
- [ ] Database connected
- [ ] Error tracking enabled (Sentry)
- [ ] Analytics enabled
- [ ] Security headers configured
- [ ] SSL certificate valid
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Backup strategy in place

---

## Environment Variables for Production

```
# API
NEXT_PUBLIC_API_URL=https://api.rgieai.com
NEXT_PUBLIC_WS_URL=wss://ws.rgieai.com

# Third-party Services
NEXT_PUBLIC_SUPABASE_URL=your_production_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_key
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...

# Monitoring
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id

# Features
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_MONITORING=true
```

---

## Performance Optimization

### 1. Image Optimization
Already using `next/image` component ✓

### 2. Code Splitting
Next.js automatically code splits ✓

### 3. Bundle Analysis
```bash
npm install --save-dev @next/bundle-analyzer
```

### 4. Caching Headers
Configure in `next.config.ts`:
```tsx
const nextConfig = {
  headers: async () => [
    {
      source: '/images/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable'
        }
      ]
    }
  ]
}
```

---

## Monitoring

### Sentry (Error Tracking)

```bash
npm install @sentry/nextjs
```

Configure in `next.config.ts`:
```tsx
import { withSentryConfig } from '@sentry/nextjs'

export default withSentryConfig(nextConfig, {
  org: 'your-org',
  project: 'your-project',
  authToken: process.env.SENTRY_AUTH_TOKEN
})
```

### Google Analytics

```tsx
// In root layout
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout() {
  return (
    <html>
      <body>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  )
}
```

---

## Security Checklist

- [ ] Content Security Policy headers set
- [ ] HTTPS enforced
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] Input validation on frontend
- [ ] Environment variables not exposed
- [ ] Dependencies updated
- [ ] No hardcoded secrets
- [ ] API authentication required
- [ ] CSRF tokens implemented
- [ ] SQL injection prevention
- [ ] XSS prevention

---

## Database Setup

### Supabase (PostgreSQL)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Get connection string
4. Add to environment variables
5. Run migrations

```bash
# Example with Supabase CLI
supabase db push
```

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      
      - run: npm install
      - run: npm run build
      - run: npm run lint
      
      - name: Deploy to Vercel
        run: |
          npm install -g vercel
          vercel deploy --prod \
            --token ${{ secrets.VERCEL_TOKEN }}
```

---

## Rollback Procedure

### If Deployment Fails

1. **Vercel**: Go to Deployments → Click previous version
2. **Docker**: `docker run -p 3000:3000 rgie-platform:previous-tag`
3. **GitHub**: `git revert <commit-hash>`

---

## Monitoring in Production

### Key Metrics

- Response time (< 2s)
- Error rate (< 0.1%)
- Uptime (> 99.9%)
- API rate limits
- Database performance

### Tools

- [Vercel Analytics](https://vercel.com/analytics)
- [Sentry](https://sentry.io)
- [DataDog](https://www.datadoghq.com)
- [New Relic](https://newrelic.com)

---

## Backup & Disaster Recovery

### Database Backups

```bash
# Supabase - automated daily backups
# Also enable point-in-time recovery
```

### Code Backups

```bash
# Push to GitHub - automatic backups
git push origin main --all --prune
```

---

## SSL/HTTPS

- Vercel: Automatic SSL
- AWS/GCP: Use managed certificates
- Self-hosted: Use Let's Encrypt with certbot

---

## DNS Configuration

After deployment, update DNS:

```
CNAME: yourdomain.com → your-vercel-deployment.vercel.app
```

---

## Post-Deployment

1. Test all features in production
2. Monitor error tracking
3. Check analytics
4. Verify API endpoints
5. Test payment processing (if applicable)
6. Check email notifications
7. Review performance metrics
8. Set up uptime monitoring

---

## Support & Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Check logs, npm install, clear cache |
| 502 Bad Gateway | Check API endpoint, restart server |
| High memory | Optimize images, implement pagination |
| Slow response | Enable caching, optimize queries |
| SSL errors | Verify certificate, check DNS |

---

## Production Checklist

- [ ] Domain configured
- [ ] SSL certificate valid
- [ ] Environment variables set
- [ ] Database connected
- [ ] API endpoints working
- [ ] Error tracking enabled
- [ ] Analytics enabled
- [ ] Backup configured
- [ ] Monitoring configured
- [ ] CDN configured (optional)
- [ ] Rate limiting enabled
- [ ] Authentication working
- [ ] Email working (if applicable)
- [ ] Payment processing (if applicable)

---

## Next Steps

1. Choose deployment platform
2. Set up environment variables
3. Configure monitoring
4. Set up CI/CD
5. Run through pre-deployment checklist
6. Deploy to staging first
7. Test thoroughly
8. Deploy to production
9. Monitor closely for first 24 hours
10. Set up on-call alerts

---

**Deployment successful! 🎉**

For questions: [support@rgieai.com](mailto:support@rgieai.com)
