"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Send, CheckCircle, AlertCircle, Users, Code, Globe, FileText, LogOut } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

interface FormData {
  teamName: string;
  teamLeaderName: string;
  teamLeaderEmail: string;
  teamLeaderPhone: string;
  teamMember2Name: string;
  teamMember2Email: string;
  teamMember3Name: string;
  teamMember3Email: string;
  teamMember4Name: string;
  teamMember4Email: string;
  projectTitle: string;
  projectDescription: string;
  techStack: string;
  projectCategory: string;
  projectUrl: string;
  githubUrl: string;
  videoUrl: string;
  additionalNotes: string;
}

const initialFormData: FormData = {
  teamName: "",
  teamLeaderName: "",
  teamLeaderEmail: "",
  teamLeaderPhone: "",
  teamMember2Name: "",
  teamMember2Email: "",
  teamMember3Name: "",
  teamMember3Email: "",
  teamMember4Name: "",
  teamMember4Email: "",
  projectTitle: "",
  projectDescription: "",
  techStack: "",
  projectCategory: "",
  projectUrl: "",
  githubUrl: "",
  videoUrl: "",
  additionalNotes: "",
};

export default function SubmitPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  
  const { user, logout } = useAuth();
  const router = useRouter();

  // Pre-fill team name from auth context
  useEffect(() => {
    if (user && user.name) {
      setFormData(prev => ({
        ...prev,
        teamName: user.name
      }));
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Using Formspree (replace YOUR_FORM_ID with actual Formspree form ID)
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          // Add team information from auth context
          submittedBy: user?.name,
          teamUsername: user?.username,
          submissionTime: new Date().toISOString(),
          _subject: `SparkLab Submission: ${formData.projectTitle} by ${user?.name}`,
          _replyto: formData.teamLeaderEmail,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData(initialFormData);
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage("Failed to submit your project. Please try again or contact support.");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['team']}>
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow py-20 lg:py-32">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* User Info & Logout */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-lg font-semibold">Welcome, {user?.name}</h2>
                <p className="text-sm text-foreground/70">Logged in as: {user?.username || user?.email}</p>
              </div>
              <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>

            {/* Header Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-headline mb-6">
                Submit Your Project
              </h1>
              <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
                Ready to showcase your innovation? Submit your SparkLab project below. 
                Make sure all team members have contributed and your project is complete.
              </p>
            </div>

          {/* Submission Guidelines */}
          <Card className="mb-8 bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Submission Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Team Information</h4>
                    <p className="text-sm text-foreground/70">Complete details for all team members (2-4 members)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Code className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Technical Details</h4>
                    <p className="text-sm text-foreground/70">Project description, tech stack, and GitHub repository</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Demo & Presentation</h4>
                    <p className="text-sm text-foreground/70">Live project URL and demo video (if available)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Upload className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Final Submission</h4>
                    <p className="text-sm text-foreground/70">Ensure all links are working and accessible</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Messages */}
          {submitStatus === "success" && (
            <Alert className="mb-6 border-green-500/50 bg-green-500/10">
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                🎉 Project submitted successfully! Our judges will review your submission. Check your email for confirmation.
              </AlertDescription>
            </Alert>
          )}

          {submitStatus === "error" && (
            <Alert className="mb-6 border-red-500/50 bg-red-500/10">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {errorMessage}
              </AlertDescription>
            </Alert>
          )}

          {/* Submission Form */}
          <Card className="bg-card/30 border-border/50">
            <CardHeader>
              <CardTitle>Project Submission Form</CardTitle>
              <CardDescription>
                Fill out all required fields to submit your SparkLab project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Team Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold border-b border-border/50 pb-2">Team Information</h3>
                  
                  <div className="grid gap-4">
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
                  </div>

                  {/* Team Leader */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-primary">Team Leader</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="teamLeaderName">Full Name *</Label>
                        <Input
                          id="teamLeaderName"
                          name="teamLeaderName"
                          value={formData.teamLeaderName}
                          onChange={handleInputChange}
                          required
                          placeholder="Team leader's full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="teamLeaderEmail">Email *</Label>
                        <Input
                          id="teamLeaderEmail"
                          name="teamLeaderEmail"
                          type="email"
                          value={formData.teamLeaderEmail}
                          onChange={handleInputChange}
                          required
                          placeholder="leader@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="teamLeaderPhone">Phone Number *</Label>
                        <Input
                          id="teamLeaderPhone"
                          name="teamLeaderPhone"
                          type="tel"
                          value={formData.teamLeaderPhone}
                          onChange={handleInputChange}
                          required
                          placeholder="+91 9876543210"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Team Members */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-primary">Team Members</h4>
                    {[2, 3, 4].map((memberNum) => (
                      <div key={memberNum} className="grid md:grid-cols-2 gap-4 p-4 bg-background/50 rounded-lg">
                        <div>
                          <Label htmlFor={`teamMember${memberNum}Name`}>Member {memberNum} Name</Label>
                          <Input
                            id={`teamMember${memberNum}Name`}
                            name={`teamMember${memberNum}Name`}
                            value={formData[`teamMember${memberNum}Name` as keyof FormData]}
                            onChange={handleInputChange}
                            placeholder={`Team member ${memberNum} name (optional)`}
                          />
                        </div>
                        <div>
                          <Label htmlFor={`teamMember${memberNum}Email`}>Member {memberNum} Email</Label>
                          <Input
                            id={`teamMember${memberNum}Email`}
                            name={`teamMember${memberNum}Email`}
                            type="email"
                            value={formData[`teamMember${memberNum}Email` as keyof FormData]}
                            onChange={handleInputChange}
                            placeholder={`member${memberNum}@example.com (optional)`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold border-b border-border/50 pb-2">Project Information</h3>
                  
                  <div className="grid gap-4">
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
                      <Label htmlFor="projectCategory">Project Category *</Label>
                      <select
                        id="projectCategory"
                        name="projectCategory"
                        value={formData.projectCategory}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      >
                        <option value="">Select a category</option>
                        <option value="web-development">Web Development</option>
                        <option value="mobile-app">Mobile App</option>
                        <option value="ai-ml">AI/ML</option>
                        <option value="iot">IoT</option>
                        <option value="blockchain">Blockchain</option>
                        <option value="game-development">Game Development</option>
                        <option value="ui-ux">UI/UX Design</option>
                        <option value="other">Other</option>
                      </select>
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
                </div>

                {/* Project Links */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold border-b border-border/50 pb-2">Project Links</h3>
                  
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="githubUrl">GitHub Repository URL *</Label>
                      <Input
                        id="githubUrl"
                        name="githubUrl"
                        type="url"
                        value={formData.githubUrl}
                        onChange={handleInputChange}
                        required
                        placeholder="https://github.com/username/project-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="projectUrl">Live Project URL</Label>
                      <Input
                        id="projectUrl"
                        name="projectUrl"
                        type="url"
                        value={formData.projectUrl}
                        onChange={handleInputChange}
                        placeholder="https://your-project.vercel.app (if deployed)"
                      />
                    </div>

                    <div>
                      <Label htmlFor="videoUrl">Demo Video URL</Label>
                      <Input
                        id="videoUrl"
                        name="videoUrl"
                        type="url"
                        value={formData.videoUrl}
                        onChange={handleInputChange}
                        placeholder="https://youtube.com/watch?v=... or drive link"
                      />
                    </div>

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
                  </div>
                </div>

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
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit Project
                      </>
                    )}
                  </Button>
                  <p className="text-sm text-foreground/60 mt-2">
                    By submitting, you agree that your project follows SparkLab guidelines and is your original work.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
    </ProtectedRoute>
  );
}