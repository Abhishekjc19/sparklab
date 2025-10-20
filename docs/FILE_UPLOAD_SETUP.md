# SparkLab File Upload Setup Guide

## Complete File Upload Implementation

I've implemented a comprehensive file upload system for the SparkLab hackathon submissions using **Formspree Pro** as the recommended solution. Here's what has been created:

### 🎯 New Features Implemented

#### 1. **Enhanced File Upload Submission Form** (`/submit-files`)
- **Location**: `src/components/FileUploadSubmissionForm.tsx`
- **Features**:
  - Multi-file upload support (presentations, source code, videos, documentation, screenshots)
  - File type validation and size limits (10MB per file)
  - Real-time file preview with removal options
  - Progress tracking during upload
  - Professional UI with drag-and-drop zones

#### 2. **Updated Organizer Dashboard** (`/event/organizer/submissions`)
- **Location**: `src/app/event/organizer/submissions/page.tsx`
- **Features**:
  - File management with download capabilities
  - File type icons and size display
  - Tabbed interface (Overview, Files, Actions)
  - Bulk download functionality
  - Enhanced filtering and search

#### 3. **Navigation Updates**
- Added "Submit Files" link to header navigation
- Separate "Submit Info" and "Submit Files" options for logged-in users
- Mobile-responsive navigation updates

#### 4. **Configuration System**
- **Location**: `src/config/forms.ts`
- Centralized configuration for file types, size limits, and form endpoints
- Easy setup instructions included

### 🔧 Setup Instructions

#### Step 1: Configure Formspree
1. **Sign up for Formspree Pro**: https://formspree.io/plans
   - Free tier: 50 submissions/month, 100MB storage
   - Pro tier: 1,000 submissions/month, 10GB storage

2. **Create a new form**:
   - Go to your Formspree dashboard
   - Click "Create a new form"
   - Note your form ID (e.g., `mbjvgpqr`)

3. **Enable file uploads**:
   - In form settings, enable "File Uploads"
   - Set max file size to 10MB
   - Allow file types: PDF, PPTX, ZIP, MP4, WebM, MOV, JPG, PNG, GIF, WebP

#### Step 2: Update Configuration
Edit `src/config/forms.ts`:

```typescript
export const FORM_CONFIG = {
  FORMSPREE_FORM_ID: "mbjvgpqr", // Replace with your form ID
  FORMSPREE_ENDPOINT: "https://formspree.io/f/mbjvgpqr", // Replace with your endpoint
  // ... rest of config
};
```

#### Step 3: Test the Implementation
1. Start the development server: `npm run dev`
2. Login with a team account
3. Navigate to `/submit-files`
4. Test file uploads with various file types
5. Check Formspree dashboard for submissions

### 📁 File Types Supported

| Category | File Types | Max Size |
|----------|------------|----------|
| **Presentation** | PDF, PPT, PPTX | 10MB |
| **Source Code** | ZIP archives | 10MB |
| **Demo Video** | MP4, WebM, MOV | 10MB |
| **Documentation** | PDF, DOC, DOCX | 10MB |
| **Screenshots** | JPG, PNG, GIF, WebP | 10MB each |

### 🎨 UI Features

#### File Upload Zones
- **Drag & Drop**: Visual drop zones for each file type
- **File Preview**: Shows file name, size, and type with removal option
- **Validation**: Real-time validation with error messages
- **Progress**: Upload progress indicator

#### Organizer Dashboard
- **File Management**: View, download, and preview all submitted files
- **Search & Filter**: Find submissions by team name, status, or category
- **Bulk Actions**: Download all files from a submission at once
- **Judge Comments**: Add comments and scores to submissions

### 🔒 Security & Validation

- **File Type Validation**: Only allowed file types can be uploaded
- **Size Limits**: 10MB per file, configurable in config
- **MIME Type Checking**: Validates actual file content, not just extension
- **Error Handling**: Comprehensive error messages for users

### 🚀 Next Steps

1. **Set up your Formspree account** and update the configuration
2. **Test the file upload functionality** thoroughly
3. **Consider upgrading to Formspree Pro** if you expect more than 50 submissions
4. **Train organizers** on using the new dashboard features
5. **Communicate to teams** about the new file submission process

### 💡 Alternative Solutions

If Formspree doesn't meet your needs, the documentation in `docs/FILE_UPLOAD_APIS.md` covers other options:
- **Netlify Forms** (free, 100 submissions/month)
- **Web3Forms + Cloudinary** (free combination)
- **Basin Forms** (paid, unlimited)

### 📞 Support

If you need help with setup or encounter issues:
1. Check the console for error messages
2. Verify Formspree configuration
3. Test with smaller files first
4. Check network connectivity and CORS settings

The implementation is production-ready and follows modern web development best practices with TypeScript, proper error handling, and responsive design.