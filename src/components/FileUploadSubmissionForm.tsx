"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { FORM_CONFIG } from "@/config/forms";
import { 
  Upload, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Image, 
  Code, 
  Video,
  X,
  Download
} from "lucide-react";

interface FileSubmission {
  teamName: string;
  projectTitle: string;
  projectDescription: string;
  techStack: string;
  category: string;
  presentationFile?: File;
  sourceCodeFile?: File;
  demoVideo?: File;
  documentationFile?: File;
  screenshotFiles: File[];
  additionalNotes: string;
}

const initialFormData: FileSubmission = {
  teamName: "",
  projectTitle: "",
  projectDescription: "",
  techStack: "",
  category: "",
  screenshotFiles: [],
  additionalNotes: "",
};

export default function FileUploadSubmissionForm() {
  const [formData, setFormData] = useState<FileSubmission>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof FileSubmission) => {
    const files = e.target.files;
    if (!files) return;

    if (fieldName === 'screenshotFiles') {
      setFormData(prev => ({
        ...prev,
        screenshotFiles: Array.from(files)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [fieldName]: files[0]
      }));
    }
  };

  const removeFile = (fieldName: keyof FileSubmission) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: undefined
    }));
  };

  const removeScreenshot = (index: number) => {
    setFormData(prev => ({
      ...prev,
      screenshotFiles: prev.screenshotFiles.filter((_, i) => i !== index)
    }));
  };

  const validateFiles = () => {
    const maxSize = FORM_CONFIG.MAX_FILE_SIZE;
    const allowedTypes = FORM_CONFIG.SUPPORTED_FILE_TYPES;

    // Check file sizes and types
    const files = [
      { file: formData.presentationFile, types: allowedTypes.presentation, name: 'Presentation' },
      { file: formData.sourceCodeFile, types: allowedTypes.sourceCode, name: 'Source Code' },
      { file: formData.demoVideo, types: allowedTypes.video, name: 'Demo Video' },
      { file: formData.documentationFile, types: allowedTypes.documentation, name: 'Documentation' },
    ];

    for (const { file, types, name } of files) {
      if (file) {
        if (file.size > maxSize) {
          throw new Error(`${name} file must be less than ${Math.round(maxSize / (1024 * 1024))}MB`);
        }
        if (!types.includes(file.type)) {
          throw new Error(`${name} file type not supported`);
        }
      }
    }

    // Check screenshots
    for (const screenshot of formData.screenshotFiles) {
      if (screenshot.size > maxSize) {
        throw new Error(`Screenshot files must be less than ${Math.round(maxSize / (1024 * 1024))}MB`);
      }
      if (!allowedTypes.images.includes(screenshot.type)) {
        throw new Error(`Screenshot must be an image file`);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setUploadProgress(0);

    try {
      // Validate files
      validateFiles();

      // Create FormData for file upload
      const submitFormData = new FormData();
      
      // Add text fields
      submitFormData.append('teamName', formData.teamName);
      submitFormData.append('projectTitle', formData.projectTitle);
      submitFormData.append('projectDescription', formData.projectDescription);
      submitFormData.append('techStack', formData.techStack);
      submitFormData.append('category', formData.category);
      submitFormData.append('additionalNotes', formData.additionalNotes);
      submitFormData.append('submissionTime', new Date().toISOString());

      // Add files
      if (formData.presentationFile) {
        submitFormData.append('presentationFile', formData.presentationFile);
      }
      if (formData.sourceCodeFile) {
        submitFormData.append('sourceCodeFile', formData.sourceCodeFile);
      }
      if (formData.demoVideo) {
        submitFormData.append('demoVideo', formData.demoVideo);
      }
      if (formData.documentationFile) {
        submitFormData.append('documentationFile', formData.documentationFile);
      }
      
      // Add screenshots
      formData.screenshotFiles.forEach((file, index) => {
        submitFormData.append(`screenshot_${index}`, file);
      });

      // Formspree with file upload support
      const response = await fetch(FORM_CONFIG.FORMSPREE_ENDPOINT, {
        method: "POST",
        body: submitFormData,
        // Don't set Content-Type header - let browser set it with boundary for multipart/form-data
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData(initialFormData);
        setUploadProgress(100);
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      setSubmitStatus("error");
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to submit your project. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const FilePreview = ({ file, onRemove, icon: Icon }: { file: File, onRemove: () => void, icon: any }) => (
    <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-primary" />
        <div>
          <p className="font-medium text-sm">{file.name}</p>
          <p className="text-xs text-foreground/60">{formatFileSize(file.size)}</p>
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={onRemove}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 max-w-4xl py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-headline mb-4">Submit Your Project Files</h1>
        <p className="text-foreground/80">
          Upload all your project materials including presentations, code, and documentation
        </p>
      </div>

      {/* Status Messages */}
      {submitStatus === "success" && (
        <Alert className="mb-6 border-green-500/50 bg-green-500/10">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            🎉 Project submitted successfully! All files have been uploaded. Our judges will review your submission.
          </AlertDescription>
        </Alert>
      )}

      {submitStatus === "error" && (
        <Alert className="mb-6 border-red-500/50 bg-red-500/10">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      <Card className="bg-card/30 border-border/50">
        <CardHeader>
          <CardTitle>Project Submission with File Uploads</CardTitle>
          <CardDescription>
            Fill out the form and upload your project files (max 10MB per file)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Basic Project Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-border/50 pb-2">Project Information</h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="teamName">Team Name *</Label>
                  <Input
                    id="teamName"
                    name="teamName"
                    value={formData.teamName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your team name"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Project Category *</Label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="">Select a category</option>
                    {FORM_CONFIG.PROJECT_CATEGORIES.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="projectTitle">Project Title *</Label>
                <Input
                  id="projectTitle"
                  name="projectTitle"
                  value={formData.projectTitle}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your project title"
                />
              </div>

              <div>
                <Label htmlFor="projectDescription">Project Description *</Label>
                <Textarea
                  id="projectDescription"
                  name="projectDescription"
                  value={formData.projectDescription}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="Describe your project, its purpose, and key features..."
                />
              </div>

              <div>
                <Label htmlFor="techStack">Technology Stack *</Label>
                <Input
                  id="techStack"
                  name="techStack"
                  value={formData.techStack}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., React, Node.js, MongoDB, Python, etc."
                />
              </div>
            </div>

            {/* File Uploads */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold border-b border-border/50 pb-2">File Uploads</h3>
              
              {/* Presentation File */}
              <div className="space-y-3">
                <Label htmlFor="presentationFile">
                  Presentation (PPT, PPTX, PDF) *
                </Label>
                {formData.presentationFile ? (
                  <FilePreview 
                    file={formData.presentationFile} 
                    onRemove={() => removeFile('presentationFile')}
                    icon={FileText}
                  />
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-foreground/50" />
                    <Input
                      id="presentationFile"
                      type="file"
                      accept=".pdf,.ppt,.pptx"
                      onChange={(e) => handleFileChange(e, 'presentationFile')}
                      required
                      className="hidden"
                    />
                    <Label htmlFor="presentationFile" className="cursor-pointer">
                      <span className="text-sm">Upload your presentation file</span>
                      <p className="text-xs text-foreground/60 mt-1">PDF, PPT, PPTX (max 10MB)</p>
                    </Label>
                  </div>
                )}
              </div>

              {/* Source Code */}
              <div className="space-y-3">
                <Label htmlFor="sourceCodeFile">
                  Source Code (ZIP Archive)
                </Label>
                {formData.sourceCodeFile ? (
                  <FilePreview 
                    file={formData.sourceCodeFile} 
                    onRemove={() => removeFile('sourceCodeFile')}
                    icon={Code}
                  />
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-foreground/50" />
                    <Input
                      id="sourceCodeFile"
                      type="file"
                      accept=".zip"
                      onChange={(e) => handleFileChange(e, 'sourceCodeFile')}
                      className="hidden"
                    />
                    <Label htmlFor="sourceCodeFile" className="cursor-pointer">
                      <span className="text-sm">Upload your source code (ZIP)</span>
                      <p className="text-xs text-foreground/60 mt-1">ZIP file (max 10MB)</p>
                    </Label>
                  </div>
                )}
              </div>

              {/* Demo Video */}
              <div className="space-y-3">
                <Label htmlFor="demoVideo">
                  Demo Video (Optional)
                </Label>
                {formData.demoVideo ? (
                  <FilePreview 
                    file={formData.demoVideo} 
                    onRemove={() => removeFile('demoVideo')}
                    icon={Video}
                  />
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-foreground/50" />
                    <Input
                      id="demoVideo"
                      type="file"
                      accept=".mp4,.webm,.mov"
                      onChange={(e) => handleFileChange(e, 'demoVideo')}
                      className="hidden"
                    />
                    <Label htmlFor="demoVideo" className="cursor-pointer">
                      <span className="text-sm">Upload demo video</span>
                      <p className="text-xs text-foreground/60 mt-1">MP4, WebM, MOV (max 10MB)</p>
                    </Label>
                  </div>
                )}
              </div>

              {/* Documentation */}
              <div className="space-y-3">
                <Label htmlFor="documentationFile">
                  Additional Documentation (Optional)
                </Label>
                {formData.documentationFile ? (
                  <FilePreview 
                    file={formData.documentationFile} 
                    onRemove={() => removeFile('documentationFile')}
                    icon={FileText}
                  />
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-foreground/50" />
                    <Input
                      id="documentationFile"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, 'documentationFile')}
                      className="hidden"
                    />
                    <Label htmlFor="documentationFile" className="cursor-pointer">
                      <span className="text-sm">Upload documentation</span>
                      <p className="text-xs text-foreground/60 mt-1">PDF, DOC, DOCX (max 10MB)</p>
                    </Label>
                  </div>
                )}
              </div>

              {/* Screenshots */}
              <div className="space-y-3">
                <Label htmlFor="screenshotFiles">
                  Screenshots (Optional)
                </Label>
                {formData.screenshotFiles.length > 0 && (
                  <div className="space-y-2">
                    {formData.screenshotFiles.map((file, index) => (
                      <FilePreview 
                        key={index}
                        file={file} 
                        onRemove={() => removeScreenshot(index)}
                        icon={Image}
                      />
                    ))}
                  </div>
                )}
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-foreground/50" />
                  <Input
                    id="screenshotFiles"
                    type="file"
                    accept=".jpg,.jpeg,.png,.gif,.webp"
                    multiple
                    onChange={(e) => handleFileChange(e, 'screenshotFiles')}
                    className="hidden"
                  />
                  <Label htmlFor="screenshotFiles" className="cursor-pointer">
                    <span className="text-sm">Upload screenshots</span>
                    <p className="text-xs text-foreground/60 mt-1">JPG, PNG, GIF, WebP (max 10MB each)</p>
                  </Label>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <Label htmlFor="additionalNotes">Additional Notes</Label>
              <Textarea
                id="additionalNotes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleInputChange}
                rows={3}
                placeholder="Any additional information, special instructions, or notes for judges..."
              />
            </div>

            {/* Upload Progress */}
            {isSubmitting && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading files...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="w-full" />
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-6">
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-3"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <Upload className="mr-2 h-4 w-4 animate-spin" />
                    Uploading Files...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Project with Files
                  </>
                )}
              </Button>
              <p className="text-sm text-foreground/60 mt-2">
                By submitting, you agree that your files follow SparkLab guidelines and are your original work.
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}