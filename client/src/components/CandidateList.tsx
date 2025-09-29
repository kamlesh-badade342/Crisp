import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Eye, Users, Trophy, Clock } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  score: number;
  status: 'completed' | 'in-progress' | 'not-started';
  completedAt?: Date;
  summary?: string;
}

interface CandidateListProps {
  candidates: Candidate[];
  onViewCandidate: (candidate: Candidate) => void;
}

export default function CandidateList({ candidates, onViewCandidate }: CandidateListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'name' | 'date'>('score');

  const filteredCandidates = candidates
    .filter(candidate => 
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'score':
          return b.score - a.score;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'date':
          if (!a.completedAt || !b.completedAt) return 0;
          return b.completedAt.getTime() - a.completedAt.getTime();
        default:
          return 0;
      }
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-chart-2 text-white';
      case 'in-progress': return 'bg-chart-3 text-white';
      case 'not-started': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-chart-2';
    if (score >= 60) return 'text-chart-3';
    return 'text-destructive';
  };

  const completedCount = candidates.filter(c => c.status === 'completed').length;
  const avgScore = completedCount > 0 
    ? candidates.filter(c => c.status === 'completed').reduce((acc, c) => acc + c.score, 0) / completedCount 
    : 0;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{candidates.length}</p>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-chart-2" />
              </div>
              <div>
                <p className="text-2xl font-bold">{Math.round(avgScore)}%</p>
                <p className="text-sm text-muted-foreground">Average Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedCount}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Sort */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Candidates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="search-candidates"
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant={sortBy === 'score' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('score')}
                data-testid="sort-score"
              >
                Score
              </Button>
              <Button 
                variant={sortBy === 'name' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('name')}
                data-testid="sort-name"
              >
                Name
              </Button>
              <Button 
                variant={sortBy === 'date' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('date')}
                data-testid="sort-date"
              >
                Date
              </Button>
            </div>
          </div>

          {/* Candidate List */}
          <div className="space-y-3">
            {filteredCandidates.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {searchTerm ? 'No candidates found matching your search.' : 'No candidates yet.'}
              </div>
            ) : (
              filteredCandidates.map((candidate) => (
                <Card key={candidate.id} className="hover-elevate cursor-pointer" data-testid={`candidate-${candidate.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{candidate.name}</h3>
                          <Badge className={getStatusColor(candidate.status)}>
                            {candidate.status.replace('-', ' ')}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{candidate.email}</p>
                        <p className="text-sm text-muted-foreground">{candidate.phone}</p>
                        {candidate.summary && (
                          <p className="text-sm mt-2 text-muted-foreground line-clamp-2">{candidate.summary}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        {candidate.status === 'completed' && (
                          <div className="text-right">
                            <div className={`text-2xl font-bold ${getScoreColor(candidate.score)}`}>
                              {candidate.score}%
                            </div>
                            {candidate.completedAt && (
                              <div className="text-xs text-muted-foreground">
                                {candidate.completedAt.toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        )}
                        <Button 
                          size="icon" 
                          variant="ghost"
                          onClick={() => onViewCandidate(candidate)}
                          data-testid={`view-candidate-${candidate.id}`}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}