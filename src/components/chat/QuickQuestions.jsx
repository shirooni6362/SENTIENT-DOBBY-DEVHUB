import { MessageSquare } from 'lucide-react';
import quickQuestionsData from '../../data/quickQuestions.json';

export default function QuickQuestions({ onQuestionClick }) {
  // Flatten all questions from all categories
  const allQuestions = quickQuestionsData.categories.flatMap(cat => cat.questions);
  
  // Show first 6 questions
  const displayQuestions = allQuestions.slice(0, 6);

  return (
    <div className="mb-6">
      <div className="flex items-center space-x-2 mb-3">
        <MessageSquare className="w-5 h-5 text-primary" />
        <h3 className="text-sm font-semibold text-secondary-700">
          Quick Questions
        </h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {displayQuestions.map((question, index) => (
          <button
            key={index}
            onClick={() => onQuestionClick(question)}
            className="text-left px-4 py-3 bg-secondary-50 hover:bg-secondary-100 text-secondary-700 text-sm rounded-lg transition-colors border border-secondary-200 hover:border-primary"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}