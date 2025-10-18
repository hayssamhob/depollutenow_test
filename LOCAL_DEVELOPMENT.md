# 🛠️ Local Development Guide

## Running with Netlify Functions (Required for On-Page Editing)

On-page editing and other translation features require Netlify Functions to be available locally.

### ⚠️ Important

**Don't use `npm run dev`** - it won't include Netlify functions!

### ✅ Correct Way to Run Locally

```bash
# Install Netlify CLI globally (one time)
npm install -g netlify-cli

# Run the app with Netlify functions
netlify dev
```

This will:
- ✅ Start Vite dev server
- ✅ Make Netlify functions available at `/.netlify/functions/*`
- ✅ Enable on-page editing
- ✅ Enable auto-translation
- ✅ Enable sync functions

### 🌐 Access Your App

Open: `http://localhost:8888` (default Netlify Dev port)

---

## Features That Require Netlify Dev

### 1. On-Page Editing
- **Function**: `/.netlify/functions/translations-update`
- **Status**: ✅ Works with `netlify dev`
- **Status**: ❌ Fails with `npm run dev` (404 error)

### 2. AI Auto-Translation
- **Function**: `/.netlify/functions/auto-translate`
- **Uses**: MyMemory API (free, no key needed)
- **Status**: ✅ Works with `netlify dev`

### 3. Sanity Sync
- **Functions**: 
  - `/.netlify/functions/sync-to-sanity`
  - `/.netlify/functions/sync-from-sanity`
- **Status**: ✅ Works with `netlify dev`

### 4. Translation Manager
- **Function**: Multiple API calls
- **Status**: ⚠️ Partially works without Netlify dev (loads local JSON)
- **Full features**: ✅ Requires `netlify dev`

---

## Troubleshooting

### Issue: 404 for `/.netlify/functions/translations-update`

**Solution**: Use `netlify dev` instead of `npm run dev`

```bash
netlify dev
```

### Issue: CORS errors from Sanity

**Cause**: Sanity doesn't allow `localhost:5174` by default

**Solutions**:

#### Option 1: Add CORS in Sanity Studio
1. Go to your Sanity project settings
2. Navigate to API → CORS Origins
3. Add: `http://localhost:8888`
4. Save

#### Option 2: Use Netlify Functions (Recommended)
The functions bypass CORS by running server-side. Already configured!

### Issue: "Cannot find module 'glob'"

**Solution**: Install dependencies

```bash
npm install
```

### Issue: Netlify Dev Port Already in Use

**Solution**: Specify a different port

```bash
netlify dev -p 3000
```

---

## Environment Variables

Create `.env` file (if not exists):

```bash
# Translation UI (required for on-page editing)
VITE_ENABLE_TRANSLATION_UI=true

# Sanity (required for sync features)
VITE_SANITY_PROJECT_ID=zlmud7gz
VITE_SANITY_DATASET=production

# Sanity Auth Token (for server-side functions only, not exposed)
SANITY_AUTH_TOKEN=your-token-here
```

### Getting Your Sanity Auth Token

1. Go to https://sanity.io/manage
2. Select your project
3. Go to API → Tokens
4. Create a new token with "Editor" permissions
5. Copy and paste into `.env`

---

## Testing On-Page Editing

1. **Start server**:
   ```bash
   netlify dev
   ```

2. **Open browser**: `http://localhost:8888`

3. **Enable edit mode**:
   - Click 🌐 button (bottom-left)
   - Click "Enable On-Page Editing"

4. **Edit text**:
   - Hover over editable text
   - Click to edit
   - Press Enter to save

5. **Verify**:
   - Check console for success message
   - Page should reload with changes

---

## Available Commands

| Command | Purpose | Netlify Functions |
|---------|---------|-------------------|
| `npm run dev` | Vite only | ❌ No |
| `netlify dev` | Full stack | ✅ Yes |
| `npm run build` | Production build | N/A |
| `npm run preview` | Preview build | ❌ No |
| `netlify deploy --prod` | Deploy to production | ✅ Yes |

---

## Production Deployment

When deploying to Netlify, functions are automatically available:

```bash
# Build and deploy
npm run build
netlify deploy --prod
```

All features work automatically in production!

---

## Quick Reference

### ✅ DO THIS:
```bash
netlify dev
# Visit: http://localhost:8888
```

### ❌ DON'T DO THIS:
```bash
npm run dev  # Functions won't work!
# Visit: http://localhost:5174  # ❌ On-page editing will fail
```

---

## Summary

- **Local Development**: Always use `netlify dev`
- **Default Port**: `http://localhost:8888`
- **Functions Path**: `/.netlify/functions/*`
- **CORS**: Handled by functions (no configuration needed)
- **Environment**: Create `.env` with Sanity credentials

**You're all set! 🚀**
