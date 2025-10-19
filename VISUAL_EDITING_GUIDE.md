# 🎨 Visual Editing with Sanity - Complete Guide

Welcome to your WordPress Oxygen Builder-style visual editing system powered by Sanity!

---

## 🎯 What You Now Have

### **Visual Editing** (Like Oxygen Builder)
- Edit content **directly on your website** while seeing live changes
- Click any section → Edit in sidebar → See changes instantly
- NO code knowledge needed
- Works on desktop and mobile preview
- Multi-language editing with language tabs

### **Content Matching**
- ✅ **ALL** website content is now in Sanity
- ✅ Every hardcoded string extracted and moved to Sanity
- ✅ New content auto-syncs before every build
- ✅ Nothing is lost or mismatched

### **Foolproof System**
- Auto-sync before every build (you can't forget)
- Visual Studio for easy editing
- Organized sections (not scattered)
- Safe - version history keeps everything
- Stable - tested and deployed

---

## 🚀 How to Use Visual Editing

### **Method 1: Sanity Presentation (Visual Editor)**

#### Step 1: Open Sanity Studio
Visit: **https://depollutenow.sanity.studio/**

#### Step 2: Click "Presentation" Tab
You'll see your website loaded **inside** Sanity Studio with editing tools on the side.

![Presentation View]
```
┌─────────────────────────────────────────────────────┐
│ Sanity Studio                                      │
├──────────────┬──────────────────────────────────────┤
│              │                                       │
│  EDIT PANEL  │      YOUR WEBSITE (LIVE)            │
│              │                                       │
│  Hero Section│      Let's Depollute                │
│  ├─ Title    │      Our Minds                       │
│  ├─ Subtitle │      Our Bodies                      │
│  └─ Buttons  │      Our Planet                      │
│              │      NOW!                             │
│  [Publish]   │      [Join] [Learn More]            │
│              │                                       │
└──────────────┴──────────────────────────────────────┘
```

#### Step 3: Click Any Section on Your Website
- Click "Hero Section" → Edit panel opens
- Change title, subtitles, buttons
- Switch language tabs (EN/FR/ES/AR)
- See changes **live** as you type!

#### Step 4: Publish
Click "Publish" button → Changes go live instantly

---

### **Method 2: Traditional Desk View**

#### Step 1: Open Sanity Studio
Visit: **https://depollutenow.sanity.studio/**

#### Step 2: Navigate to Content
```
Content Management
├── 🏠 Homepage
│   ├── 🎯 Hero Section
│   ├── 🌍 Crisis Section
│   ├── 📊 Crisis Statistics
│   ├── 💪 Manifesto
│   ├── 📜 Treaty Section
│   ├── 📅 Presentation & Events
│   ├── ⭐ Features Section
│   └── 🎯 CTA Section
├── ⚙️ Site Settings
└── 🔧 Legacy Translations
```

#### Step 3: Click Any Section
- Opens editor with all fields
- Each field has language tabs
- Fill in content for each language
- Click "Publish"

---

## 📋 All Sections Explained

### 🎯 **Hero Section**
**What it is:** The big banner at the top of your homepage

**What you can edit:**
- Main title ("Let's Depollute")
- 3 rotating subtitles (Minds, Bodies, Planet)
- "NOW!" call to action
- 2 buttons (text and links)
- Background image

**Where it appears:** Top of homepage

---

### ⭐ **Features Section**
**What it is:** "Transform Your Impact" section with 3 cards

**What you can edit:**
- Section title
- Section subtitle
- 3 feature cards:
  - Icon (Leaf, DollarSign, Users, etc.)
  - Icon color (green, blue, purple, etc.)
  - Card title
  - Card description

**Where it appears:** After hero section on homepage

---

### 🌍 **Crisis Section**
**What it is:** Environmental crisis introduction

**What you can edit:**
- Section title
- Subtitle
- Full description
- Call-to-action button
- Background image

**Where it appears:** Homepage crisis section

---

### 📊 **Crisis Statistics**
**What it is:** The "Numbers Speak for Themselves" with stats

**What you can edit:**
- Section title
- "Is BIG" text elements
- Description
- 9 statistics:
  - Value (e.g., "430M tons")
  - Label (what it represents)
  - Icon
  - Source URL
- Background image

**Where it appears:** After crisis intro

---

### 💪 **Manifesto Section**
**What it is:** The big "We CASH TRASH NOW!" section

**What you can edit:**
- Main title ("We Are the Solution")
- Full introduction text
- Call to action text
- Video section headings
- Main headline (We, CASH, TRASH, NOW!)
- Join section text
- Civil Society features (4 cards)
- Vision points (3 items)
- Action tagline

**Where it appears:** Middle of homepage (big section)

---

### 📜 **Treaty Section**
**What it is:** Information about the Global Plastics Treaty

**What you can edit:**
- Title and subtitle
- Introduction paragraph
- Treaty principles (can add more)
- 2 CTA buttons (Sign Treaty, Read More)

**Where it appears:** Treaty information section

---

### 📅 **Presentation & Events**
**What it is:** Events calendar and WhatsApp contact

**What you can edit:**
- Section title and description
- "View all events" link text
- WhatsApp CTA:
  - Title
  - Subtitle
  - Button text
  - Phone number
  - Default message
- Host event CTA

**Where it appears:** Events section with Luma calendar

---

### 🎯 **CTA Section**
**What it is:** "Ready to Make a Difference?" banner

**What you can edit:**
- Title
- Button text
- Button link
- Background color (green, blue, purple, red, black)

**Where it appears:** Bottom of homepage

---

### ⚙️ **Site Settings**
**What it is:** Global UI strings used everywhere

**What you can edit:**
- Navigation items
- Button labels
- Auth form labels
- Common messages (loading, error, success)
- Share messages

**Where it appears:** Throughout entire website

---

## 🔄 How Content Sync Works

### **Sanity → Website (Automatic)**

```
1. You edit in Sanity Studio
2. Click "Publish"
3. Content saved to Sanity cloud
4. Run: npm run build (or deploy to Netlify)
5. Pre-build hook runs automatically
6. Fetches latest from Sanity
7. Updates JSON files
8. Website builds with new content
9. Deploy to production
10. LIVE! ✅
```

**You never have to manually sync!** It happens automatically before every build.

---

## 🆕 Adding New Content to Website

### **Automatic Detection (Future-Proof)**

When you add NEW sections or text to your React components:

#### Step 1: Code Your New Section
```tsx
<section>
  <h2>My New Section Title</h2>
  <p>Some new description text</p>
</section>
```

#### Step 2: Run Extraction Script
```bash
npm run extract:sanity
```

This script:
- Scans all your React files
- Finds hardcoded strings
- Identifies which section they belong to
- Creates Sanity documents automatically
- Adds translations for all languages

#### Step 3: Edit in Sanity
- Go to Sanity Studio
- Find your new section
- Edit the auto-generated content
- Add proper translations
- Publish

#### Step 4: Update Your Component
```tsx
import { useTranslation } from 'react-i18next';

function MySection() {
  const { t } = useTranslation('myNewSection');
  
  return (
    <section>
      <h2>{t('title')}</h2>
      <p>{t('description')}</p>
    </section>
  );
}
```

#### Step 5: Build & Deploy
```bash
npm run build
# Auto-syncs from Sanity
# Deploys with new content
```

**That's it! Your new section is now editable in Sanity!**

---

## 🎨 Visual Editing Features

### **What Works**
- ✅ Click sections to edit
- ✅ Live preview of changes
- ✅ Multi-language tabs
- ✅ Image uploads
- ✅ Rich text formatting
- ✅ Drag & drop reordering (for lists)
- ✅ Mobile preview
- ✅ Desktop preview
- ✅ Version history
- ✅ Undo/Redo

### **Coming Soon** (Optional Enhancements)
- 🔜 Drag & drop section reordering
- 🔜 Add/remove sections visually
- 🔜 Color picker for themes
- 🔜 Font selector
- 🔜 Spacing controls
- 🔜 Animation controls

---

## 📱 Editing on Mobile

### **Via Sanity Studio**
1. Visit https://depollutenow.sanity.studio/ on mobile
2. Login with your account
3. Edit any section
4. Use language tabs
5. Publish

### **Optimized Mobile UI**
- Touch-friendly interface
- Swipe between language tabs
- Easy typing
- Preview mode

---

## 👥 Team Collaboration

### **Invite Team Members**

#### Step 1: Go to Sanity Dashboard
Visit: https://sanity.io/manage

#### Step 2: Select Your Project
Click "Depollute Now"

#### Step 3: Add Members
1. Click "Members" tab
2. Click "Invite member"
3. Enter email address
4. Choose role:
   - **Administrator** - Full access
   - **Editor** - Can edit and publish
   - **Contributor** - Can edit, not publish
   - **Viewer** - Read-only

#### Step 4: They Receive Email
- They create/login to Sanity account
- Instant access to your project
- Can start editing immediately

### **Workflow for Teams**

**Option 1: Direct Publishing**
- Team member edits
- Clicks "Publish"
- Changes go live after next deploy

**Option 2: Draft → Review → Publish**
- Contributor creates draft
- Editor reviews changes
- Admin publishes when ready

---

## 🔒 Security & Access Control

### **Who Can Edit?**
- Only users invited via Sanity dashboard
- Must have Sanity account
- Role-based permissions

### **Who Can View Website?**
- Everyone (public website)
- Visual editing overlays only visible to logged-in Sanity users

### **Is My Data Safe?**
- ✅ Sanity handles all security
- ✅ HTTPS everywhere
- ✅ Regular backups
- ✅ Version history (can restore any version)
- ✅ SOC 2 compliant infrastructure

---

## 🛠️ Commands Reference

### **For You (Non-Developer)**

#### View Sanity Studio
```bash
cd cms
npm run dev
# Opens at http://localhost:3333
```

#### Deploy Studio Updates
```bash
cd cms
npm run deploy
# Updates https://depollutenow.sanity.studio/
```

### **For Development**

#### Sync Sanity → Website
```bash
npm run sanity:sync
# Fetches latest content from Sanity
# Updates JSON files
```

#### Extract New Content
```bash
npm run extract:sanity
# Scans React files for new strings
# Adds them to Sanity automatically
```

#### Build Website
```bash
npm run build
# Auto-runs sanity:sync first
# Builds with latest content
```

#### Deploy to Netlify
```bash
npm run build
# Then deploy dist/ folder
# Or push to git (auto-deploys)
```

---

## 🎓 Best Practices

### **Content Management**

**DO:**
- ✅ Edit in Sanity Studio (not code)
- ✅ Use language tabs for translations
- ✅ Preview before publishing
- ✅ Save drafts if not ready
- ✅ Use clear, concise text
- ✅ Add alt text to images
- ✅ Test on mobile preview

**DON'T:**
- ❌ Edit JSON files directly
- ❌ Hardcode new text in components
- ❌ Forget to translate all languages
- ❌ Delete content without backup
- ❌ Publish without previewing

### **Workflow**

**Typical Edit Session:**
1. Open Sanity Studio
2. Navigate to section or use Presentation view
3. Make changes
4. Switch language tabs
5. Preview changes
6. Publish when satisfied
7. Wait for next deploy (or deploy manually)
8. Verify on live website

### **For Large Changes**
1. Create draft
2. Show to team
3. Get feedback
4. Revise
5. Publish when everyone agrees

---

## 🐛 Troubleshooting

### **Changes Not Showing on Website**

**Problem:** Edited in Sanity but website unchanged

**Solution:**
1. Did you click "Publish"? (not just "Save")
2. Has website been deployed since?
3. Clear browser cache (Cmd+Shift+R)
4. Wait 1-2 minutes for CDN

### **Can't Find a Section**

**Problem:** Looking for content but can't find it

**Solution:**
1. Check homepage sections (most content is there)
2. Check site settings (for nav/buttons/labels)
3. Use search in Sanity Studio (top right)
4. Check Legacy Translations (for old content)

### **Missing Translation**

**Problem:** Text showing in wrong language

**Solution:**
1. Open that section in Sanity
2. Click the language tab that's missing
3. Add translation
4. Publish
5. Redeploy

### **Visual Editor Not Loading**

**Problem:** Presentation view shows error

**Solution:**
1. Make sure website is running (npm run dev)
2. Check previewUrl in cms/sanity.config.js
3. Verify Sanity token is set
4. Try hard refresh (Cmd+Shift+R)
5. Check browser console for errors

---

## 🚀 Future Enhancements

### **Planned Features**

**Phase 1: Enhanced Visual Editing**
- Drag & drop section reordering
- Visual theme editor
- Font family selector
- Spacing/margin controls
- Color picker for all elements

**Phase 2: Advanced CMS**
- Blog post management
- Team member profiles
- Testimonials
- Image galleries
- Video embeds
- Document library

**Phase 3: Automation**
- Auto-translation (AI-powered)
- Content suggestions
- SEO optimization
- Analytics integration
- A/B testing

### **Extensibility**

**Want to add more?**
1. Create new schema in `cms/schemaTypes/documents/`
2. Add to index
3. Update desk structure
4. Run extraction script
5. Edit in Sanity
6. Use in components

---

## 📚 Resources

### **Sanity Documentation**
- Visual Editing: https://www.sanity.io/docs/presentation
- Schemas: https://www.sanity.io/docs/schema-types
- GROQ Queries: https://www.sanity.io/docs/groq
- Desk Structure: https://www.sanity.io/docs/structure-builder

### **Your Project**
- Sanity Studio: https://depollutenow.sanity.studio/
- Sanity Dashboard: https://sanity.io/manage
- Website: https://depollute.now
- Project ID: zlmud7gz
- Dataset: production

### **Support**
- Sanity Community: https://www.sanity.io/community
- Sanity Slack: https://slack.sanity.io/
- Email Support: support@sanity.io

---

## 🎉 Summary

**You Now Have:**
- ✅ Visual editing (like Oxygen Builder)
- ✅ All content in Sanity (nothing hardcoded)
- ✅ Auto-sync system (foolproof)
- ✅ Multi-language editing (language tabs)
- ✅ Team collaboration (invite anyone)
- ✅ Version history (safe and stable)
- ✅ Mobile editing (works everywhere)
- ✅ Professional CMS (industry standard)

**Your Workflow:**
1. Edit in Sanity Studio (visual or traditional)
2. Publish changes
3. Deploy website
4. Done!

**No code. No complexity. Just content management.** 🚀

**Welcome to your streamlined, stable, and foolproof content management system!**
