import { useState } from 'react';
import { Card } from '@/components/ui/card';
import TabNavigation from './TabNavigation';
import ResumeUpload from './ResumeUpload';
import ChatInterface from './ChatInterface';
import CandidateList from './CandidateList';
import WelcomeBackModal from './WelcomeBackModal';
import ThemeToggle from './ThemeToggle';
import { Users, MessageSquare } from 'lucide-react';

// Mock data interfaces
interface Message {
  id: string;
  content: string;
  type: 'ai' | 'user';
  timestamp: Date;
}

interface Question {
  id: string;
  content: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeLimit: number;
}

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  score: number;
  status: 'completed' | 'in-progress' | 'not-started';
  completedAt?: Date;
  summary?: string;
  messages?: Message[];
}

interface ResumeData {
  name?: string;
  email?: string;
  phone?: string;
  text?: string;
}

// todo: remove mock functionality - replace with real backend integration
const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1-234-567-8900',
    score: 85,
    status: 'completed',
    completedAt: new Date('2024-01-15'),
    summary: 'Strong technical skills in React and Node.js. Good problem-solving approach and clear communication.',
    messages: [
      { id: '1', content: 'What is React?', type: 'ai', timestamp: new Date() },
      { id: '2', content: 'React is a JavaScript library for building user interfaces...', type: 'user', timestamp: new Date() }
    ]
  },
  {
    id: '2',
    name: 'Jane Smith', 
    email: 'jane.smith@email.com',
    phone: '+1-234-567-8901',
    score: 92,
    status: 'completed',
    completedAt: new Date('2024-01-14'),
    summary: 'Excellent understanding of full-stack concepts. Great coding practices and attention to detail.'
  }
];

const mockQuestions: Question[] = [
  { id: '1', content: 'What is the difference between let, const, and var in JavaScript?', difficulty: 'Easy', timeLimit: 20 },
  { id: '2', content: 'Explain React\'s virtual DOM and how it works.', difficulty: 'Easy', timeLimit: 20 },
  { id: '3', content: 'How would you optimize a slow React component?', difficulty: 'Medium', timeLimit: 60 },
  { id: '4', content: 'Explain the difference between SQL and NoSQL databases.', difficulty: 'Medium', timeLimit: 60 },
  { id: '5', content: 'Design a scalable architecture for a chat application.', difficulty: 'Hard', timeLimit: 120 },
  { id: '6', content: 'How would you implement real-time features in a web application?', difficulty: 'Hard', timeLimit: 120 }
];

interface SavedSession {
  candidateName: string;
  currentQuestion: number;
  totalQuestions: number;
  timeRemaining: number;
  lastSaved: Date;
}

export default function InterviewApp() {
  const [activeTab, setActiveTab] = useState<'interview' | 'dashboard'>('interview');
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [currentCandidate, setCurrentCandidate] = useState<Candidate | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);
  const [savedSession] = useState<SavedSession | null>({
    candidateName: 'Previous Candidate',
    currentQuestion: 3,
    totalQuestions: 6,
    timeRemaining: 45,
    lastSaved: new Date(Date.now() - 30 * 60 * 1000)
  });

  // todo: remove mock functionality - replace with session restoration logic
  const handleResumeUploaded = (data: ResumeData) => {
    setResumeData(data);
    console.log('Resume uploaded:', data);
  };

  const handleStartInterview = () => {
    if (!resumeData) return;
    
    // todo: remove mock functionality - replace with real candidate creation
    const newCandidate: Candidate = {
      id: Date.now().toString(),
      name: resumeData.name || 'Unknown',
      email: resumeData.email || '',
      phone: resumeData.phone || '',
      score: 0,
      status: 'in-progress',
      messages: []
    };
    
    setCurrentCandidate(newCandidate);
    setIsInterviewActive(true);
    setCurrentQuestionIndex(0);
    
    // Start with first question
    const firstQuestion = mockQuestions[0];
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      content: `Welcome ${newCandidate.name}! I'll be conducting your technical interview today. We'll go through 6 questions of increasing difficulty. Let's start with an easy question:\n\n${firstQuestion.content}`,
      type: 'ai',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    console.log('Starting interview for:', newCandidate.name);
  };

  const handleSendMessage = (message: string) => {
    if (!currentCandidate) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      type: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // todo: remove mock functionality - replace with real AI response
    setTimeout(() => {
      const nextQuestionIndex = currentQuestionIndex + 1;
      
      if (nextQuestionIndex < mockQuestions.length) {
        const nextQuestion = mockQuestions[nextQuestionIndex];
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: `Good answer! Here's your next question (${nextQuestion.difficulty}):\n\n${nextQuestion.content}`,
          type: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
        setCurrentQuestionIndex(nextQuestionIndex);
      } else {
        // Interview completed
        const completionMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: 'Congratulations! You\'ve completed all 6 questions. Your interview has been submitted for review.',
          type: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, completionMessage]);
        setIsInterviewActive(false);
        
        // todo: remove mock functionality - replace with real scoring
        const finalScore = Math.floor(Math.random() * 40) + 60; // Mock score 60-100
        const completedCandidate: Candidate = {
          ...currentCandidate,
          score: finalScore,
          status: 'completed',
          completedAt: new Date(),
          summary: 'Interview completed successfully. Candidate showed good technical understanding.',
          messages: [...messages, userMessage, completionMessage]
        };
        
        setCandidates(prev => [...prev, completedCandidate]);
        console.log('Interview completed with score:', finalScore);
      }
    }, 1500);
  };

  const handleTimeUp = () => {
    console.log('Time is up for current question');
    // todo: remove mock functionality - replace with real auto-submission logic
    handleSendMessage('[No answer provided - time expired]');
  };

  const handleViewCandidate = (candidate: Candidate) => {
    console.log('Viewing candidate details:', candidate);
    // todo: remove mock functionality - replace with real candidate detail view
  };

  const currentQuestion = mockQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold">AI Interview Assistant</h1>
          </div>
          <ThemeToggle />
        </div>
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'interview' ? (
          <div className="max-w-4xl mx-auto p-6">
            {!isInterviewActive && !currentCandidate ? (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-2">Start Your Technical Interview</h2>
                  <p className="text-muted-foreground">Upload your resume to begin the AI-powered interview process</p>
                </div>
                <ResumeUpload 
                  onResumeUploaded={handleResumeUploaded}
                  onStartInterview={handleStartInterview}
                />
              </div>
            ) : (
              <Card className="h-[calc(100vh-12rem)]">
                <ChatInterface
                  currentQuestion={currentQuestion}
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  onTimeUp={handleTimeUp}
                  isInterviewActive={isInterviewActive}
                  questionNumber={currentQuestionIndex + 1}
                  totalQuestions={mockQuestions.length}
                />
              </Card>
            )}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto p-6">
            <CandidateList 
              candidates={candidates}
              onViewCandidate={handleViewCandidate}
            />
          </div>
        )}
      </main>

      {/* Welcome Back Modal */}
      <WelcomeBackModal
        isOpen={showWelcomeBack}
        session={savedSession}
        onResume={() => {
          console.log('Resuming previous session');
          setShowWelcomeBack(false);
          // todo: remove mock functionality - implement real session restoration
        }}
        onStartNew={() => {
          console.log('Starting new session');
          setShowWelcomeBack(false);
        }}
        onClose={() => setShowWelcomeBack(false)}
      />
    </div>
  );
}