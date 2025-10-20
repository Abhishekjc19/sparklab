"use client";

import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import FileUploadSubmissionForm from "@/components/FileUploadSubmissionForm";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function SubmitPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20">
          <div className="text-center py-8">
            <p className="text-foreground/80 text-lg">
              Welcome, <span className="font-semibold text-primary">{user?.name}</span>! 
              Submit your hackathon project with all required files below.
            </p>
          </div>
          <FileUploadSubmissionForm />
        </div>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}