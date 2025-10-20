# Free Form APIs with File Upload Support for SparkLab Submissions

## 🎯 Overview
This document outlines free form API solutions that can handle file uploads including PPTs, documents, images, and other submission materials for the SparkLab event.

## 🆓 Recommended Free Solutions

### 1. **Formspree Pro (Recommended)**
- **Free Tier**: 50 submissions/month + 100MB file storage
- **File Support**: PDFs, PPTs, Images, Documents (up to 10MB per file)
- **Features**: File uploads, email notifications, spam protection
- **Best For**: Medium-scale hackathons

**Setup:**
```typescript
const formData = new FormData();
formData.append('file', file);
formData.append('teamName', teamName);
formData.append('projectTitle', projectTitle);

fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: formData
});
```

### 2. **Netlify Forms + Netlify Large Media (Alternative)**
- **Free Tier**: 100 submissions/month + 1GB file storage
- **File Support**: All file types
- **Requirement**: Deploy on Netlify
- **Features**: Built-in file handling, no external dependencies

### 3. **Web3Forms + File Upload Service**
- **Free Tier**: 250 submissions/month
- **File Storage**: Use with free cloud storage (Google Drive API, Cloudinary)
- **Setup**: Combine Web3Forms with separate file storage

### 4. **Basin Forms (Alternative)**
- **Free Tier**: 100 submissions/month + file uploads
- **File Support**: Up to 10MB per submission
- **Features**: Built-in file storage, email notifications

### 5. **Hybrid Solution: Form API + Cloud Storage**
- **Form**: Web3Forms (250 submissions/month)
- **Files**: Cloudinary (10GB free) or Google Drive API
- **Benefits**: High file limits, reliable storage

## 🏆 **Recommended Implementation: Formspree Pro**

### Why Formspree Pro?
- ✅ Built-in file upload support
- ✅ Direct file storage (no external setup needed)
- ✅ Email notifications with attachments
- ✅ Easy integration
- ✅ Spam protection
- ✅ Dashboard for managing submissions

### File Upload Limits:
- **File Size**: Up to 10MB per file
- **File Types**: PDFs, PPT/PPTX, DOC/DOCX, Images, ZIP files
- **Storage**: 100MB total storage
- **Submissions**: 50 per month

### Perfect for SparkLab because:
- Teams can upload presentation files (PPT/PDF)
- Source code archives (ZIP files)
- Design mockups (Images)
- Documentation (PDF/DOC)
- Demo videos (links + thumbnails)

## 🔧 Implementation Options

### Option A: Simple File Upload Form
```typescript
const handleSubmit = async (formData) => {
  const form = new FormData();
  
  // Add form fields
  form.append('teamName', formData.teamName);
  form.append('projectTitle', formData.projectTitle);
  form.append('description', formData.description);
  
  // Add files
  if (formData.presentationFile) {
    form.append('presentation', formData.presentationFile);
  }
  if (formData.sourceCode) {
    form.append('sourceCode', formData.sourceCode);
  }
  
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: form
  });
};
```

### Option B: Multiple File Types Support
- **Presentation**: PPT, PPTX, PDF (up to 10MB)
- **Source Code**: ZIP files (up to 10MB)
- **Demo Video**: MP4 or YouTube/Vimeo links
- **Documentation**: PDF, DOC (up to 5MB)
- **Images**: PNG, JPG for screenshots

### Option C: Hybrid Approach
- **Form Data**: Formspree/Web3Forms
- **Large Files**: Google Drive API or Cloudinary
- **Benefits**: Higher file size limits

## 📊 Comparison Table

| Service | Submissions/Month | File Storage | File Size Limit | Setup Time |
|---------|------------------|--------------|----------------|------------|
| Formspree Pro | 50 | 100MB | 10MB/file | 5 min |
| Netlify Forms | 100 | 1GB | No limit | 10 min |
| Web3Forms + Cloudinary | 250 | 10GB | 10MB/file | 15 min |
| Basin Forms | 100 | Included | 10MB/file | 5 min |

## 🚀 Quick Start Guide

### 1. Formspree Setup (Recommended)
1. Go to [formspree.io](https://formspree.io)
2. Create account and new form
3. Enable file uploads in form settings
4. Set file size limits (up to 10MB)
5. Configure email notifications
6. Copy form endpoint URL

### 2. Update Submission Form
- Add file input fields
- Handle file validation
- Show upload progress
- Display file preview

### 3. Organizer Dashboard Integration
- List all submissions with file links
- Download files directly
- Preview supported file types
- Bulk download options

## 🔒 Security & Best Practices

### File Validation:
- Check file types (whitelist approach)
- Validate file sizes
- Scan for malicious content
- Organize by team/checkpoint

### Data Management:
- Regular backups
- File naming conventions
- Team-based organization
- Submission timestamps

## 💡 Implementation Recommendation

**For SparkLab Event:**
1. **Use Formspree Pro** for the main implementation
2. **Backup with Web3Forms + Cloudinary** for overflow
3. **File Types**: PPT, PDF, ZIP, Images
4. **Organization**: Team folders with timestamp
5. **Notifications**: Email organizers on new submissions

This gives you a robust, free file upload system that can handle all submission types for your hackathon!