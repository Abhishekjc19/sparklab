// Configuration for file upload and form submission
export const FORM_CONFIG = {
  // Formspree configuration
  FORMSPREE_FORM_ID: "YOUR_FORMSPREE_FORM_ID", // Replace with your actual Formspree form ID
  FORMSPREE_ENDPOINT: "https://formspree.io/f/YOUR_FORMSPREE_FORM_ID", // Replace with your actual endpoint
  
  // File upload limits
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB in bytes
  MAX_TOTAL_STORAGE: 100 * 1024 * 1024, // 100MB total storage limit for free tier
  
  // Supported file types
  SUPPORTED_FILE_TYPES: {
    presentation: [
      'application/pdf',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    ],
    sourceCode: [
      'application/zip',
      'application/x-zip-compressed'
    ],
    video: [
      'video/mp4',
      'video/webm',
      'video/quicktime'
    ],
    documentation: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ],
    images: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp'
    ]
  },
  
  // Categories for project submissions
  PROJECT_CATEGORIES: [
    { value: "web-development", label: "Web Development" },
    { value: "mobile-app", label: "Mobile App" },
    { value: "ai-ml", label: "AI/ML" },
    { value: "iot", label: "IoT" },
    { value: "blockchain", label: "Blockchain" },
    { value: "game-development", label: "Game Development" },
    { value: "ui-ux", label: "UI/UX Design" },
    { value: "other", label: "Other" }
  ]
};

// Instructions for setup
export const SETUP_INSTRUCTIONS = {
  formspree: {
    title: "Formspree Setup Instructions",
    steps: [
      "1. Sign up for a free Formspree account at https://formspree.io",
      "2. Create a new form and note down your form ID (e.g., 'mbjvgpqr')",
      "3. In your form settings, enable file uploads",
      "4. Set file upload limits to 10MB per file",
      "5. Configure allowed file types: PDF, PPTX, ZIP, MP4, WebM, MOV, JPG, PNG, GIF, WebP",
      "6. Replace 'YOUR_FORMSPREE_FORM_ID' in this config with your actual form ID",
      "7. Test the form submission to ensure files are being uploaded correctly"
    ],
    limits: [
      "Free tier: 50 submissions/month",
      "Free tier: 100MB total file storage",
      "Pro tier: 1,000 submissions/month",
      "Pro tier: 10GB total file storage"
    ]
  }
};