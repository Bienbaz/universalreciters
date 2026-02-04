import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import {
  Upload,
  Play,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Edit2,
  Trash2,
  DollarSign,
  Loader2,
  FileVideo,
  AlertCircle,
} from "lucide-react";

interface UserVideo {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  duration: string;
  views: number;
  likes: number;
  comments: number;
  unlockFee: number;
  earnings: number;
  createdAt: string;
  isPublished: boolean;
}

const UserContent = () => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null as File | null,
    unlockFee: 0,
  });

  const [userVideos] = useState<UserVideo[]>([
    {
      id: "1",
      title: "My Beautiful Quran Recitation",
      description: "A complete recitation of Surah Ar-Rahman with proper tajweed",
      duration: "12:45",
      views: 1240,
      likes: 234,
      comments: 45,
      unlockFee: 3,
      earnings: 18720,
      createdAt: "3 days ago",
      isPublished: true,
    },
    {
      id: "2",
      title: "Tajweed Rules Explained",
      description: "Learn the fundamentals of proper Quranic recitation",
      duration: "15:20",
      views: 890,
      likes: 156,
      comments: 23,
      unlockFee: 5,
      earnings: 4450,
      createdAt: "1 week ago",
      isPublished: true,
    },
  ]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.size > 500 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Maximum file size is 500MB",
          variant: "destructive",
        });
        return;
      }
      setFormData(prev => ({ ...prev, file }));
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.file || !formData.unlockFee) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (formData.unlockFee < 0 || formData.unlockFee > 100) {
      toast({
        title: "Invalid fee",
        description: "Lock fee must be between 0 and 100 points",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    
    try {
      // Simulate upload with progress
      for (let i = 0; i <= 100; i += 10) {
        setUploadProgress(i);
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      toast({
        title: "Upload successful!",
        description: "Your video has been published and is now available for viewers",
      });
      
      setFormData({ title: "", description: "", file: null, unlockFee: 0 });
      setUploadProgress(0);
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const totalEarnings = userVideos.reduce((sum, v) => sum + v.earnings, 0);
  const totalViews = userVideos.reduce((sum, v) => sum + v.views, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Content</h1>
          <p className="text-muted-foreground mt-1">Upload, manage, and monetize your Quran recitation videos</p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground">Total Videos</div>
              <div className="text-3xl font-bold text-foreground mt-2">{userVideos.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground">Total Views</div>
              <div className="text-3xl font-bold text-foreground mt-2">{totalViews.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground">Total Earnings</div>
              <div className="text-3xl font-bold text-success mt-2">₦{totalEarnings.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground">Avg. Lock Fee</div>
              <div className="text-3xl font-bold text-primary mt-2">
                {userVideos.length > 0
                  ? (userVideos.reduce((sum, v) => sum + v.unlockFee, 0) / userVideos.length).toFixed(1)
                  : 0} pts
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload and Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upload Form */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Video
              </CardTitle>
              <CardDescription>Create and monetize your content</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Video Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter video title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your video content"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="h-24"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file">Video File</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:border-primary transition-colors">
                    <input
                      id="file"
                      type="file"
                      accept="video/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="file" className="cursor-pointer">
                      <FileVideo className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-foreground">Click to upload or drag and drop</p>
                      <p className="text-xs text-muted-foreground">MP4, WebM (Max 500MB)</p>
                      {formData.file && (
                        <p className="text-xs text-primary mt-2">{formData.file.name}</p>
                      )}
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fee">Unlock Fee (in points)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="fee"
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0 (free) to 100"
                      value={formData.unlockFee}
                      onChange={(e) => setFormData(prev => ({ ...prev, unlockFee: parseInt(e.target.value) || 0 }))}
                    />
                    <div className="flex items-center px-3 bg-muted rounded-md text-sm font-medium text-foreground">
                      ≈ ₦{(formData.unlockFee * 50).toLocaleString()}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Users will need this many points to unlock your video</p>
                </div>

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Publish Video
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Content List */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Your Videos</CardTitle>
              <CardDescription>{userVideos.length} published video{userVideos.length !== 1 ? 's' : ''}</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="published">
                <TabsList>
                  <TabsTrigger value="published">Published</TabsTrigger>
                  <TabsTrigger value="drafts">Drafts</TabsTrigger>
                </TabsList>

                <TabsContent value="published" className="space-y-4 mt-4">
                  {userVideos.length > 0 ? (
                    userVideos.map((video) => (
                      <div
                        key={video.id}
                        className="border border-border rounded-lg p-4 hover:border-primary transition-colors"
                      >
                        <div className="flex gap-4">
                          <div className="w-24 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                            <Play className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-foreground truncate">{video.title}</h3>
                            <p className="text-xs text-muted-foreground mt-1">{video.duration} • {video.createdAt}</p>
                            <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Eye className="w-3 h-3" />
                                {video.views}
                              </div>
                              <div className="flex items-center gap-1">
                                <Heart className="w-3 h-3" />
                                {video.likes}
                              </div>
                              <div className="flex items-center gap-1">
                                <MessageCircle className="w-3 h-3" />
                                {video.comments}
                              </div>
                              {video.unlockFee > 0 && (
                                <div className="flex items-center gap-1">
                                  <DollarSign className="w-3 h-3" />
                                  {video.unlockFee} pts
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="font-semibold text-primary">₦{video.earnings.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">earnings</p>
                            <div className="flex gap-2 mt-3">
                              <Button variant="ghost" size="sm">
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">No videos published yet</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="drafts" className="space-y-4 mt-4">
                  <div className="text-center py-8">
                    <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No draft videos</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserContent;
