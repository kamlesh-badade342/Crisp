import CandidateList from '../CandidateList';

const mockCandidates = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1-234-567-8900',
    score: 85,
    status: 'completed' as const,
    completedAt: new Date('2024-01-15'),
    summary: 'Strong technical skills in React and Node.js. Good problem-solving approach and clear communication.'
  },
  {
    id: '2', 
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    phone: '+1-234-567-8901',
    score: 92,
    status: 'completed' as const,
    completedAt: new Date('2024-01-14'),
    summary: 'Excellent understanding of full-stack concepts. Great coding practices and attention to detail.'
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob.johnson@email.com', 
    phone: '+1-234-567-8902',
    score: 0,
    status: 'in-progress' as const
  },
  {
    id: '4',
    name: 'Alice Wilson',
    email: 'alice.wilson@email.com',
    phone: '+1-234-567-8903',
    score: 78,
    status: 'completed' as const,
    completedAt: new Date('2024-01-13'),
    summary: 'Good technical knowledge but needs improvement in communication and time management.'
  }
];

export default function CandidateListExample() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <CandidateList 
        candidates={mockCandidates}
        onViewCandidate={(candidate) => {
          console.log('Viewing candidate:', candidate);
        }}
      />
    </div>
  );
}