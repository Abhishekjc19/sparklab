# SparkLab Submission Form - API Setup Guide

## 🎯 Overview
This guide explains how to set up free form APIs for the SparkLab submission page. We've implemented multiple options for you to choose from.

## 🆓 Free Form API Options

### 1. **Formspree (Recommended)**
- **Free Tier**: 50 submissions/month
- **Features**: Spam protection, email notifications, file uploads
- **Setup Time**: 5 minutes

#### Setup Steps:
1. Go to [formspree.io](https://formspree.io)
2. Sign up with your email
3. Create a new form
4. Copy your form ID (looks like `xvgpjnkr`)
5. Replace `YOUR_FORM_ID` in `/src/app/submit/page.tsx` with your actual form ID

```typescript
// Replace this line in the code:
const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
// With your actual form ID:
const response = await fetch("https://formspree.io/f/xvgpjnkr", {
```

### 2. **Netlify Forms** (Alternative)
- **Free Tier**: 100 submissions/month
- **Features**: Spam filtering, webhooks, integrations
- **Requirement**: Deploy on Netlify

#### Setup Steps:
1. Deploy your app to Netlify
2. Add `netlify` attribute to your form
3. Enable form detection in Netlify dashboard

### 3. **Web3Forms**
- **Free Tier**: 250 submissions/month
- **Features**: No signup required, instant setup
- **Setup Time**: 2 minutes

#### Setup Steps:
1. Go to [web3forms.com](https://web3forms.com)
2. Enter your email to get an access key
3. Replace the fetch URL in the code

### 4. **Getform**
- **Free Tier**: 50 submissions/month
- **Features**: Dashboard, integrations, file uploads
- **Setup Time**: 5 minutes

## 🔧 Implementation Details

### Current Implementation Features:
- ✅ Complete team information collection
- ✅ Project details and tech stack
- ✅ GitHub and live project URLs
- ✅ Demo video submission
- ✅ Form validation
- ✅ Loading states and error handling
- ✅ Success/error feedback
- ✅ Mobile responsive design
- ✅ Accessible form elements

### Form Fields:
- **Team Information**: Name, leader details, member details
- **Project Information**: Title, description, category, tech stack
- **Links**: GitHub repo, live URL, demo video
- **Additional**: Notes and special instructions

### Data Storage:
- All submissions are stored in your chosen form service
- Email notifications sent to organizers
- CSV export available from most services
- Integration with Google Sheets possible

## 🚀 Quick Start (Formspree)

1. **Sign up at Formspree:**
   ```
   https://formspree.io/register
   ```

2. **Create a new form:**
   - Click "New Form"
   - Name it "SparkLab Submissions"
   - Copy the form ID

3. **Update the code:**
   ```typescript
   // In /src/app/submit/page.tsx, line 73
   const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
   ```

4. **Test the form:**
   - Visit `/submit` on your local server
   - Fill out the form and submit
   - Check your email for notifications

## 📊 Data Management

### What data is collected:
- Team details (names, emails, phone)
- Project information
- Technical specifications
- Demo links and repositories
- Additional notes

### Data access:
- All form services provide dashboards
- Export to CSV/Excel
- Email notifications for new submissions
- API access for custom integrations

## 🔒 Security Features

- **Spam Protection**: Most services include built-in spam filtering
- **Rate Limiting**: Prevent form abuse
- **Email Verification**: Confirm submission receipts
- **HTTPS**: Secure data transmission

## 🎨 Customization Options

### Adding more fields:
```typescript
// Add to FormData interface
interface FormData {
  // ... existing fields
  newField: string;
}

// Add to form JSX
<Input
  name="newField"
  value={formData.newField}
  onChange={handleInputChange}
/>
```

### File upload support:
- Formspree Pro: Direct file uploads
- Free alternatives: Google Drive/Dropbox links
- Image hosting: Imgur, Cloudinary free tiers

## 📱 Mobile Optimization

The form is fully responsive and includes:
- Touch-friendly inputs
- Optimized layouts for mobile
- Proper input types (email, tel, url)
- Accessible labels and focus states

## 🎯 Next Steps

1. Choose your preferred form service
2. Sign up and get your API credentials
3. Update the form endpoint in the code
4. Test the submission flow
5. Configure email notifications
6. Set up data export if needed

## 💡 Pro Tips

- Test the form thoroughly before the event
- Set up email notifications to multiple organizers
- Consider webhook integrations for real-time processing
- Have a backup plan (Google Forms) ready
- Monitor submission counts during the event

---

**Need help?** Contact the development team or check the documentation of your chosen form service.