# 🎨 Sanity CMS Guide - Complete Content Management

Welcome to your new Sanity-powered content management system! This guide will show you how to edit all your website content without touching any code.

---

## 🚀 Quick Start

### 1. Open Sanity Studio

```bash
cd cms
npm run dev
```

This opens Sanity Studio at: `http://localhost:3333`

### 2. Login

Use your Sanity credentials (the same ones from sanity.io)

### 3. Start Editing!

You'll see a beautiful, organized interface with:
- 🏠 **Homepage** - All your homepage sections
- ⚙️ **Site Settings** - Global UI text (buttons, navigation, etc.)
- 🔧 **Legacy Translations** - Old translation system (will be migrated)

---

## 📖 What You Can Edit

### 🏠 Homepage Sections

#### **Hero Section** (The big banner at the top)
- **Main Title**: "Let's Depollute"
- **Rotating Subtitles**: The three colored lines
  - Our Minds (green)
  - Our Bodies (blue)
  - Our Planet (yellow)
- **Call to Action**: "NOW!"
- **Buttons**: "Join the Movement" and "Learn More"
- **Background Image**: Upload or change the hero image

**How to edit:**
1. Click "🏠 Homepage"
2. Click "Hero Section"
3. Edit any field
4. You'll see tabs: 🇬🇧 EN | 🇫🇷 FR | 🇪🇸 ES | 🇸🇦 AR
5. Click a tab to edit that language
6. Click "Publish" when done

#### **Crisis Section** (Environmental crisis info)
- **Title & Subtitle**: Main heading
- **Description**: Explanation text
- **Statistics**: Add/edit key statistics
  - Number (e.g., "9M", "72%")
  - Label (what it represents)
  - Description (optional longer explanation)
- **Call to Action**: Button text and link
- **Background Image**

#### **Treaty Section** (About the depollution treaty)
- **Title & Subtitle**
- **Introduction**: Opening paragraph
- **Principles**: List of treaty principles
  - Each principle has:
    - Title
    - Description
    - Icon (choose from dropdown)
- **Call to Action Buttons**: 
  - Sign the treaty
  - Read more

### ⚙️ Site Settings (Global UI Strings)

All the small text elements used throughout your site:

**Navigation Tab:**
- Home, About, Treaty, Dashboard
- Sign In, Sign Out

**Forms & Buttons Tab:**
- Join the Movement
- Learn More
- Submit, Cancel, Save

**Authentication Tab:**
- Sign In, Sign Up
- Email, Password labels
- Forgot Password

**Common UI Tab:**
- Loading, Error, Success messages
- Read More
- Share Message (for social media)

---

## 🌍 Multi-Language Editing

Every text field shows language tabs at the top:

```
[🇬🇧 English] [🇫🇷 Français] [🇪🇸 Español] [🇸🇦 العربية]
```

### How It Works:

1. **English is required** (base language)
2. **Other languages are optional** but recommended
3. **Switch tabs** to edit each language
4. **Missing translations** are shown with indicators
5. **Preview** each language before publishing

### Example Workflow:

1. Edit English version first
2. Click French tab
3. Translate the content
4. Click Spanish tab
5. Translate again
6. Publish when all languages are ready

---

## 🎯 Best Practices

### ✅ DO:
- **Edit English first** - it's the base language
- **Use clear, concise text** - especially for buttons
- **Preview before publishing** - use the "Preview" button
- **Save drafts** - use "Save" if not ready to publish
- **Add translator notes** - use the "Notes" field where available

### ❌ DON'T:
- **Don't delete existing content** without checking with the team
- **Don't use HTML tags** - Sanity handles formatting
- **Don't forget to publish** - saves don't go live until published
- **Don't skip required fields** - English is required for all text

---

## 📝 Common Tasks

### How to Change Homepage Title

1. Open Sanity Studio
2. Click "🏠 Homepage"
3. Click "Hero Section"
4. Edit "Main Title" field
5. Click English tab → Type new title
6. Click French tab → Type French version
7. Click "Publish"
8. Done! Changes are live.

### How to Add a New Crisis Statistic

1. Go to "🏠 Homepage" → "Crisis Section"
2. Scroll to "Statistics"
3. Click "+ Add item"
4. Fill in:
   - Number: e.g., "9M"
   - Label: Click English tab → Type "Deaths per year"
   - Label: Click French tab → Type "Morts par an"
   - Description: Add optional longer text
5. Click "Publish"

### How to Change Navigation Text

1. Click "⚙️ Site Settings"
2. Click "Navigation" tab at the top
3. Find the item you want to change (e.g., "Nav: Home")
4. Click language tabs to edit each version
5. Click "Publish"

### How to Add a New Treaty Principle

1. Go to "🏠 Homepage" → "Treaty Section"
2. Scroll to "Treaty Principles"
3. Click "+ Add item"
4. Fill in:
   - Title (all languages)
   - Description (all languages)
   - Icon (choose from dropdown)
5. Drag to reorder if needed
6. Click "Publish"

---

## 🔍 Understanding the Interface

### Document Status

- **Published** 🟢 - Live on your website
- **Draft** 🟡 - Saved but not live
- **Changes** 🔵 - Edited since last publish

### Buttons Explained

- **Publish** - Makes changes live
- **Save** - Saves without publishing
- **Discard** - Cancels all changes
- **Duplicate** - Creates a copy

### Field Types

- **String** - Short text (titles, labels)
- **Text** - Longer text (descriptions)
- **Block Content** - Rich text with formatting
- **Image** - Upload images
- **Array** - Lists of items (statistics, principles)
- **Object** - Grouped fields (buttons with text + link)

---

## 🎨 Advanced Features

### Using the Vision Tool

The Vision tool lets you test queries:

1. Click "Vision" in the top menu
2. Write a GROQ query (Sanity's query language)
3. See results in real-time

Example query:
```groq
*[_type == "heroSection"][0]{
  title,
  subtitles
}
```

### Content Preview

Some schemas may have preview configured:
- Shows how content will look
- Updates in real-time as you type
- Helps catch mistakes before publishing

### Scheduling (Pro Feature)

If you have Sanity Pro:
- Schedule content to publish later
- Set up workflows
- Add approval processes

---

## 🚨 Troubleshooting

### "Changes not appearing on website"

**Solution:**
1. Did you click "Publish"? (not just "Save")
2. Wait 1-2 minutes for cache to clear
3. Hard refresh your browser (Cmd+Shift+R on Mac, Ctrl+F5 on Windows)
4. Redeploy the site if needed

### "Can't find a document"

**Solution:**
- Check if it's in the correct section
- Use the search bar (top of sidebar)
- Check if it's been deleted (check trash)

### "Missing translations"

**Solution:**
- English is required first
- Other languages are optional
- Look for empty tabs or missing indicators
- Copy from English and translate

### "Studio won't start"

**Solution:**
```bash
cd cms
npm install
npm run dev
```

---

## 🔐 User Management

### Adding Team Members

1. Go to https://sanity.io/manage
2. Select your project "Depollute Now"
3. Click "Members"
4. Click "Invite member"
5. Enter their email
6. Choose role:
   - **Admin** - Full access
   - **Editor** - Can edit and publish
   - **Viewer** - Read-only

### Roles Explained

- **Administrator**: Can manage everything including team members
- **Editor**: Can create, edit, and publish content
- **Contributor**: Can create and edit, but not publish
- **Viewer**: Can only view content, not edit

---

## 📚 Resources

### Official Sanity Resources

- **Documentation**: https://www.sanity.io/docs
- **Community**: https://www.sanity.io/community
- **YouTube**: https://www.youtube.com/sanityio
- **Support**: support@sanity.io

### Your Project Links

- **Studio (Local)**: http://localhost:3333
- **Studio (Deployed)**: https://depollute-now.sanity.studio (if deployed)
- **Sanity Dashboard**: https://sanity.io/manage
- **Project ID**: zlmud7gz
- **Dataset**: production

---

## 🎉 Next Steps

### After Mastering Basic Editing:

1. **Explore schemas** - Understand document structure
2. **Learn GROQ** - Query your content
3. **Set up workflows** - If you have multiple editors
4. **Add more content types** - Blog posts, team members, etc.
5. **Customize the studio** - Brand colors, logo, etc.

### Ready to Add More Content Types?

Contact your developer (or use Windsurf) to add:
- Blog posts
- Team member profiles
- Testimonials
- FAQ sections
- Case studies
- Event listings

---

## 💡 Tips for Non-Developers

1. **You can't break anything** - Sanity has version history
2. **Experiment freely** - Use drafts to test
3. **Ask for help** - The Sanity community is friendly
4. **Take screenshots** - Document your own workflows
5. **Regular backups** - Sanity does this automatically

---

## 🎯 Summary

You now have:
- ✅ Clean, organized Sanity Studio
- ✅ Easy multi-language editing
- ✅ All content in one place
- ✅ No code changes needed
- ✅ Professional CMS experience

**Your workflow:**
1. Open Sanity Studio
2. Edit content
3. Publish
4. Done!

**That's it! Welcome to effortless content management! 🎉**
