#!/bin/bash

# SparkLab Form API Setup Script
# This script helps you quickly set up the form API

echo "🚀 SparkLab Submission Form Setup"
echo "================================="
echo ""

echo "📝 Available Form Services:"
echo "1. Formspree (Recommended) - 50 submissions/month free"
echo "2. Web3Forms - 250 submissions/month free"
echo "3. Netlify Forms - 100 submissions/month free"
echo "4. Getform - 50 submissions/month free"
echo ""

read -p "Which service would you like to use? (1-4): " choice

case $choice in
  1)
    echo ""
    echo "📋 Formspree Setup Instructions:"
    echo "1. Go to https://formspree.io"
    echo "2. Sign up with your email"
    echo "3. Create a new form named 'SparkLab Submissions'"
    echo "4. Copy your form ID (looks like 'xvgpjnkr')"
    echo ""
    read -p "Enter your Formspree form ID: " form_id
    
    # Update the form endpoint in the submission page
    if [[ -f "src/app/submit/page.tsx" ]]; then
      sed -i.bak "s/YOUR_FORM_ID/$form_id/g" src/app/submit/page.tsx
      echo "✅ Updated submission form with your Formspree ID: $form_id"
    else
      echo "❌ Could not find src/app/submit/page.tsx"
      echo "Please manually replace 'YOUR_FORM_ID' with '$form_id' in the file"
    fi
    ;;
  2)
    echo ""
    echo "📋 Web3Forms Setup Instructions:"
    echo "1. Go to https://web3forms.com"
    echo "2. Enter your email to get an access key"
    echo "3. Copy the access key"
    echo ""
    read -p "Enter your Web3Forms access key: " access_key
    echo "Update the fetch URL in src/app/submit/page.tsx to:"
    echo "https://api.web3forms.com/submit"
    echo "And add access_key: '$access_key' to the form data"
    ;;
  3)
    echo ""
    echo "📋 Netlify Forms Setup Instructions:"
    echo "1. Deploy your app to Netlify"
    echo "2. Add 'data-netlify=\"true\"' to your form element"
    echo "3. Forms will be automatically detected"
    echo "4. Update the fetch URL to: '/'"
    ;;
  4)
    echo ""
    echo "📋 Getform Setup Instructions:"
    echo "1. Go to https://getform.io"
    echo "2. Create a new form"
    echo "3. Copy your form endpoint URL"
    echo ""
    read -p "Enter your Getform endpoint URL: " endpoint_url
    echo "Replace the fetch URL in src/app/submit/page.tsx with:"
    echo "$endpoint_url"
    ;;
  *)
    echo "❌ Invalid choice. Please run the script again."
    exit 1
    ;;
esac

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Test the form by running 'npm run dev'"
echo "2. Visit http://localhost:9002/submit"
echo "3. Fill out and submit the form"
echo "4. Check your email for notifications"
echo ""
echo "📚 For detailed setup instructions, see:"
echo "docs/FORM_API_SETUP.md"