"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Download, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Users, 
  FileText, 
  Code, 
  Video, 
  Image,
  ExternalLink,
  Star,
  MessageSquare,
  Filter,
  Search,
  Globe
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface FileAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

interface ProjectSubmission {
  id: string;
  teamName: string;
  projectTitle: string;
  projectDescription: string;
  techStack: string[];
  category: string;
  submissionTime: string;
  status: "pending" | "approved" | "rejected" | "under-review";
  score?: number;
  files: {
    presentation?: FileAttachment;
    sourceCode?: FileAttachment;
    demoVideo?: FileAttachment;
    documentation?: FileAttachment;
    screenshots: FileAttachment[];
  };
  links: {
    github?: string;
    liveDemo?: string;
    video?: string;
  };
  additionalNotes?: string;
  judgeComments?: string;
}

// Mock data with file attachments
const mockSubmissions: ProjectSubmission[] = [
  {
    id: "1",
    teamName: "Code Warriors",
    projectTitle: "EcoTrack - Carbon Footprint Monitor",
    projectDescription: "A comprehensive web application that helps users track and reduce their carbon footprint through personalized recommendations and community challenges.",
    techStack: ["React", "Node.js", "MongoDB", "Python", "TensorFlow"],
    category: "web-development",
    submissionTime: "2024-01-15T14:30:00Z",
    status: "pending",
    files: {
      presentation: {
        id: "p1",
        name: "EcoTrack_Presentation.pptx",
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        size: 8457280, // ~8.4MB
        url: "https://example.com/files/ecotrack-presentation.pptx"
      },
      sourceCode: {
        id: "s1",
        name: "ecotrack-source-code.zip",
        type: "application/zip",
        size: 5234560, // ~5.2MB
        url: "https://example.com/files/ecotrack-source.zip"
      },
      demoVideo: {
        id: "v1",
        name: "ecotrack-demo.mp4",
        type: "video/mp4",
        size: 9876543, // ~9.8MB
        url: "https://example.com/files/ecotrack-demo.mp4"
      },
      screenshots: [
        {
          id: "i1",
          name: "dashboard-screenshot.png",
          type: "image/png",
          size: 654321,
          url: "https://example.com/files/dashboard.png"
        },
        {
          id: "i2",
          name: "mobile-view.png",
          type: "image/png",
          size: 432109,
          url: "https://example.com/files/mobile.png"
        }
      ]
    },
    links: {
      github: "https://github.com/codewarriors/ecotrack",
      liveDemo: "https://ecotrack-demo.netlify.app",
    },
    additionalNotes: "We implemented ML algorithms for personalized carbon reduction suggestions. The mobile app version is also ready for deployment."
  },
  {
    id: "2",
    teamName: "AI Innovators",
    projectTitle: "SmartHealth - AI Medical Assistant",
    projectDescription: "An AI-powered medical assistant that provides preliminary health assessments and connects users with appropriate healthcare professionals.",
    techStack: ["Python", "FastAPI", "React", "TensorFlow", "PostgreSQL"],
    category: "ai-ml",
    submissionTime: "2024-01-15T16:45:00Z",
    status: "under-review",
    score: 85,
    files: {
      presentation: {
        id: "p2",
        name: "SmartHealth_Final_Presentation.pdf",
        type: "application/pdf",
        size: 6789012,
        url: "https://example.com/files/smarthealth-presentation.pdf"
      },
      sourceCode: {
        id: "s2",
        name: "smarthealth-complete-source.zip",
        type: "application/zip",
        size: 15678900,
        url: "https://example.com/files/smarthealth-source.zip"
      },
      documentation: {
        id: "d2",
        name: "API_Documentation.pdf",
        type: "application/pdf",
        size: 2345678,
        url: "https://example.com/files/api-docs.pdf"
      },
      screenshots: [
        {
          id: "i3",
          name: "ai-diagnosis-interface.png",
          type: "image/png",
          size: 876543,
          url: "https://example.com/files/ai-interface.png"
        }
      ]
    },
    links: {
      github: "https://github.com/aiinnovators/smarthealth",
      video: "https://youtube.com/watch?v=demo123",
    },
    judgeComments: "Excellent AI implementation. Strong technical execution and user interface.",
    additionalNotes: "Model trained on 50K+ medical records. HIPAA compliant architecture implemented."
  },
  {
    id: "3",
    teamName: "Blockchain Builders",
    projectTitle: "DeFi Lending Platform",
    projectDescription: "A decentralized finance platform enabling peer-to-peer lending with smart contracts and automated interest calculation.",
    techStack: ["Solidity", "React", "Web3.js", "Node.js", "Ethereum"],
    category: "blockchain",
    submissionTime: "2024-01-15T18:20:00Z",
    status: "approved",
    score: 92,
    files: {
      presentation: {
        id: "p3",
        name: "DeFi_Platform_Pitch.pptx",
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        size: 12345678,
        url: "https://example.com/files/defi-presentation.pptx"
      },
      sourceCode: {
        id: "s3",
        name: "defi-smart-contracts.zip",
        type: "application/zip",
        size: 3456789,
        url: "https://example.com/files/defi-contracts.zip"
      },
      documentation: {
        id: "d3",
        name: "Smart_Contract_Audit.pdf",
        type: "application/pdf",
        size: 1234567,
        url: "https://example.com/files/audit-report.pdf"
      }
    },
    links: {
      github: "https://github.com/blockchainbuilders/defi-platform",
      liveDemo: "https://defi-platform-testnet.vercel.app",
    },
    judgeComments: "Outstanding blockchain implementation. Smart contracts are well-audited and secure.",
    additionalNotes: "Deployed on Ethereum testnet. Gas optimization implemented."
  }
];

export default function OrganizerSubmissionsPage() {
  const [submissions, setSubmissions] = useState<ProjectSubmission[]>(mockSubmissions);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "rejected": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "under-review": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default: return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    }
  };

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.projectTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || submission.status === filterStatus;
    const matchesCategory = filterCategory === "all" || submission.category === filterCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const updateSubmissionStatus = (id: string, newStatus: "approved" | "rejected" | "under-review") => {
    setSubmissions(prev => prev.map(submission => 
      submission.id === id ? { ...submission, status: newStatus } : submission
    ));
  };

  const downloadAllFiles = (submission: ProjectSubmission) => {
    const allFiles = [
      submission.files.presentation,
      submission.files.sourceCode,
      submission.files.demoVideo,
      submission.files.documentation,
      ...submission.files.screenshots
    ].filter(Boolean);

    allFiles.forEach(file => {
      if (file) {
        // In a real app, this would trigger actual downloads
        window.open(file.url, '_blank');
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-headline mb-4">Hackathon Submissions Dashboard</h1>
        <p className="text-foreground/80">Review and manage all project submissions with file attachments</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-card/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-2xl font-bold">{submissions.length}</p>
                <p className="text-sm text-foreground/60">Total Submissions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-2xl font-bold">{submissions.filter(s => s.status === 'approved').length}</p>
                <p className="text-sm text-foreground/60">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-yellow-400" />
              <div>
                <p className="text-2xl font-bold">{submissions.filter(s => s.status === 'pending' || s.status === 'under-review').length}</p>
                <p className="text-sm text-foreground/60">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <XCircle className="h-8 w-8 text-red-400" />
              <div>
                <p className="text-2xl font-bold">{submissions.filter(s => s.status === 'rejected').length}</p>
                <p className="text-sm text-foreground/60">Rejected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground/40 h-4 w-4" />
                <Input
                  placeholder="Search by team name or project title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="under-review">Under Review</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="web-development">Web Development</SelectItem>
                <SelectItem value="mobile-app">Mobile App</SelectItem>
                <SelectItem value="ai-ml">AI/ML</SelectItem>
                <SelectItem value="blockchain">Blockchain</SelectItem>
                <SelectItem value="iot">IoT</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Submissions List */}
      <div className="space-y-6">
        {filteredSubmissions.map((submission) => (
          <Card key={submission.id} className="bg-card/30 border-border/50">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-xl">{submission.projectTitle}</CardTitle>
                    <Badge className={getStatusColor(submission.status)}>
                      {submission.status.replace('-', ' ')}
                    </Badge>
                    {submission.score && (
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {submission.score}/100
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-base">
                    <span className="font-medium text-primary">{submission.teamName}</span> • 
                    <span className="ml-1 capitalize">{submission.category.replace('-', ' ')}</span> • 
                    <span className="ml-1">{new Date(submission.submissionTime).toLocaleString()}</span>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadAllFiles(submission)}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download All
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="files">Files ({Object.values(submission.files).flat().filter(Boolean).length})</TabsTrigger>
                  <TabsTrigger value="actions">Actions</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Project Description</h4>
                    <p className="text-foreground/80">{submission.projectDescription}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Technology Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {submission.techStack.map((tech, index) => (
                        <Badge key={index} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </div>

                  {submission.links && (
                    <div>
                      <h4 className="font-semibold mb-2">Project Links</h4>
                      <div className="flex flex-wrap gap-3">
                        {submission.links.github && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={submission.links.github} target="_blank" rel="noopener noreferrer">
                              <Code className="h-4 w-4 mr-2" />
                              GitHub
                              <ExternalLink className="h-3 w-3 ml-1" />
                            </a>
                          </Button>
                        )}
                        {submission.links.liveDemo && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={submission.links.liveDemo} target="_blank" rel="noopener noreferrer">
                              <Globe className="h-4 w-4 mr-2" />
                              Live Demo
                              <ExternalLink className="h-3 w-3 ml-1" />
                            </a>
                          </Button>
                        )}
                        {submission.links.video && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={submission.links.video} target="_blank" rel="noopener noreferrer">
                              <Video className="h-4 w-4 mr-2" />
                              Demo Video
                              <ExternalLink className="h-3 w-3 ml-1" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  )}

                  {submission.additionalNotes && (
                    <div>
                      <h4 className="font-semibold mb-2">Additional Notes</h4>
                      <p className="text-foreground/80 bg-background/50 p-3 rounded border">
                        {submission.additionalNotes}
                      </p>
                    </div>
                  )}

                  {submission.judgeComments && (
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Judge Comments
                      </h4>
                      <Alert>
                        <AlertDescription>{submission.judgeComments}</AlertDescription>
                      </Alert>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="files" className="space-y-4">
                  <div className="grid gap-4">
                    {submission.files.presentation && (
                      <div className="flex items-center justify-between p-3 bg-background/50 rounded border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-blue-400" />
                          <div>
                            <p className="font-medium">Presentation</p>
                            <p className="text-sm text-foreground/60">
                              {submission.files.presentation.name} • {formatFileSize(submission.files.presentation.size)}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <a href={submission.files.presentation.url} download>
                              <Download className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    )}

                    {submission.files.sourceCode && (
                      <div className="flex items-center justify-between p-3 bg-background/50 rounded border">
                        <div className="flex items-center gap-3">
                          <Code className="h-5 w-5 text-green-400" />
                          <div>
                            <p className="font-medium">Source Code</p>
                            <p className="text-sm text-foreground/60">
                              {submission.files.sourceCode.name} • {formatFileSize(submission.files.sourceCode.size)}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" asChild>
                            <a href={submission.files.sourceCode.url} download>
                              <Download className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    )}

                    {submission.files.demoVideo && (
                      <div className="flex items-center justify-between p-3 bg-background/50 rounded border">
                        <div className="flex items-center gap-3">
                          <Video className="h-5 w-5 text-purple-400" />
                          <div>
                            <p className="font-medium">Demo Video</p>
                            <p className="text-sm text-foreground/60">
                              {submission.files.demoVideo.name} • {formatFileSize(submission.files.demoVideo.size)}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <a href={submission.files.demoVideo.url} download>
                              <Download className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    )}

                    {submission.files.documentation && (
                      <div className="flex items-center justify-between p-3 bg-background/50 rounded border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-orange-400" />
                          <div>
                            <p className="font-medium">Documentation</p>
                            <p className="text-sm text-foreground/60">
                              {submission.files.documentation.name} • {formatFileSize(submission.files.documentation.size)}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <a href={submission.files.documentation.url} download>
                              <Download className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    )}

                    {submission.files.screenshots.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-3">Screenshots ({submission.files.screenshots.length})</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {submission.files.screenshots.map((screenshot) => (
                            <div key={screenshot.id} className="flex items-center justify-between p-3 bg-background/50 rounded border">
                              <div className="flex items-center gap-3">
                                <Image className="h-5 w-5 text-pink-400" />
                                <div>
                                  <p className="font-medium text-sm">{screenshot.name}</p>
                                  <p className="text-xs text-foreground/60">{formatFileSize(screenshot.size)}</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" asChild>
                                  <a href={screenshot.url} download>
                                    <Download className="h-4 w-4" />
                                  </a>
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="actions" className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={() => updateSubmissionStatus(submission.id, "approved")}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => updateSubmissionStatus(submission.id, "rejected")}
                      variant="destructive"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      onClick={() => updateSubmissionStatus(submission.id, "under-review")}
                      variant="outline"
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      Mark Under Review
                    </Button>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-2">Add Judge Comments</h4>
                    <textarea
                      className="w-full p-3 border border-border rounded-md bg-background"
                      rows={3}
                      placeholder="Add comments about this submission..."
                    />
                    <Button className="mt-2">Save Comments</Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSubmissions.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-foreground/60 text-lg">No submissions match your current filters.</p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setFilterStatus("all");
                setFilterCategory("all");
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
  { id: 1, title: 'Initial Wireframes', deadline: '2025-10-21T23:59:59' },
  { id: 2, title: 'User Research', deadline: '2025-10-24T23:59:59' },
  { id: 3, title: 'Prototype', deadline: '2025-10-28T23:59:59' },
];

const mockSubmissions = [
  { 
    id: 1, 
    team_id: 1, 
    team_name: 'Design Masters',
    checkpoint_id: 1, 
    checkpoint_name: 'Initial Wireframes',
    file_url: 'https://example.com/files/designmasters_wireframes.pdf', 
    submitted_at: '2025-10-20T14:30:00',
    status: 'pending'
  },
  { 
    id: 2, 
    team_id: 2, 
    team_name: 'UX Warriors',
    checkpoint_id: 1, 
    checkpoint_name: 'Initial Wireframes',
    file_url: 'https://example.com/files/uxwarriors_wireframes.pdf', 
    submitted_at: '2025-10-20T15:45:00',
    status: 'approved'
  },
  { 
    id: 3, 
    team_id: 3, 
    team_name: 'Creative Minds',
    checkpoint_id: 1, 
    checkpoint_name: 'Initial Wireframes',
    file_url: 'https://example.com/files/creativeminds_wireframes.pdf', 
    submitted_at: '2025-10-20T16:20:00',
    status: 'rejected'
  },
];

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [checkpoints, setCheckpoints] = useState(mockCheckpoints);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCheckpointId, setFilterCheckpointId] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  
  const handleApproveSubmission = (id: number) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: 'approved' } : sub
    ));
    
    toast({
      title: 'Success',
      description: 'Submission approved',
    });
  };
  
  const handleRejectSubmission = (id: number) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: 'rejected' } : sub
    ));
    
    toast({
      title: 'Success',
      description: 'Submission rejected',
    });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending</Badge>;
      case 'approved':
        return <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Approved</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20">Rejected</Badge>;
      default:
        return null;
    }
  };
  
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };
  
  // Filter submissions based on search, checkpoint, and status
  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = 
      submission.team_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.checkpoint_name.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCheckpoint = filterCheckpointId === null || submission.checkpoint_id === filterCheckpointId;
    const matchesStatus = filterStatus === null || submission.status === filterStatus;
    
    return matchesSearch && matchesCheckpoint && matchesStatus;
  });
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Submissions</h1>
          <p className="text-muted-foreground">Review and manage participant submissions</p>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative md:flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search submissions..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <select
            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            value={filterCheckpointId || ''}
            onChange={(e) => setFilterCheckpointId(e.target.value ? parseInt(e.target.value) : null)}
          >
            <option value="">All Checkpoints</option>
            {checkpoints.map((checkpoint) => (
              <option key={checkpoint.id} value={checkpoint.id}>
                {checkpoint.title}
              </option>
            ))}
          </select>
          
          <select
            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            value={filterStatus || ''}
            onChange={(e) => setFilterStatus(e.target.value || null)}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {filteredSubmissions.length === 0 ? (
          <Card>
            <CardContent className="flex items-center justify-center h-40">
              <p className="text-muted-foreground">No submissions found</p>
            </CardContent>
          </Card>
        ) : (
          filteredSubmissions.map((submission) => (
            <Card key={submission.id}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0">
                <div>
                  <CardTitle className="text-lg flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    {submission.team_name}
                  </CardTitle>
                  <CardDescription>
                    Checkpoint: {submission.checkpoint_name}
                  </CardDescription>
                </div>
                {getStatusBadge(submission.status)}
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  Submitted: {formatTimestamp(submission.submitted_at)}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href={submission.file_url} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download Submission
                    </a>
                  </Button>
                  
                  {submission.status === 'pending' && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-green-500 hover:text-green-700 hover:bg-green-100/10"
                        onClick={() => handleApproveSubmission(submission.id)}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-red-500 hover:text-red-700 hover:bg-red-100/10"
                        onClick={() => handleRejectSubmission(submission.id)}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}