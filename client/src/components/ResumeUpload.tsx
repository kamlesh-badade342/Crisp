import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, FileText, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ResumeData {
  name?: string;
  email?: string;
  phone?: string;
  text?: string;
}

interface ResumeUploadProps {
  onResumeUploaded: (data: ResumeData) => void;
  onStartInterview: () => void;
}

export default function ResumeUpload({ onResumeUploaded, onStartInterview }: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (selectedFile: File) => {
    if (!selectedFile.type.includes('pdf') && !selectedFile.type.includes('word')) {
      toast({ title: 'Invalid file type', description: 'Please upload a PDF or DOCX file', variant: 'destructive' });
      return;
    }

    setFile(selectedFile);
    setUploading(true);

    try {
      // Mock resume parsing - in real app this would call the backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockData: ResumeData = {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '', // Missing phone to simulate missing field collection
        text: 'Senior Full Stack Developer with 5+ years experience...'
      };

      setResumeData(mockData);
      const missing = [];
      if (!mockData.name) missing.push('name');
      if (!mockData.email) missing.push('email');
      if (!mockData.phone) missing.push('phone');
      setMissingFields(missing);
      
      onResumeUploaded(mockData);
      toast({ title: 'Resume uploaded successfully', description: 'Please fill in any missing information' });
    } catch (error) {
      toast({ title: 'Upload failed', description: 'Failed to parse resume', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    if (resumeData) {
      const updated = { ...resumeData, [field]: value };
      setResumeData(updated);
      setMissingFields(prev => prev.filter(f => f !== field));
      onResumeUploaded(updated);
    }
  };

  const canStartInterview = resumeData && missingFields.length === 0;

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          Upload Resume
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!file ? (
          <div 
            className="border-2 border-dashed border-border rounded-lg p-8 text-center hover-elevate cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            data-testid="upload-area"
          >
            <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Click to upload PDF or DOCX</p>
            <Input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
              data-testid="file-input"
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span className="text-sm">{file.name}</span>
              </div>
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={() => {
                  setFile(null);
                  setResumeData(null);
                  setMissingFields([]);
                }}
                data-testid="remove-file"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {uploading && (
              <div className="text-center py-4">
                <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Parsing resume...</p>
              </div>
            )}

            {resumeData && (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name">Name {missingFields.includes('name') && <span className="text-destructive">*</span>}</Label>
                  <Input
                    id="name"
                    value={resumeData.name || ''}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email {missingFields.includes('email') && <span className="text-destructive">*</span>}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={resumeData.email || ''}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter your email"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone {missingFields.includes('phone') && <span className="text-destructive">*</span>}</Label>
                  <Input
                    id="phone"
                    value={resumeData.phone || ''}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Enter your phone number"
                    data-testid="input-phone"
                  />
                </div>

                <Button 
                  className="w-full" 
                  disabled={!canStartInterview}
                  onClick={onStartInterview}
                  data-testid="button-start-interview"
                >
                  Start Interview
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}