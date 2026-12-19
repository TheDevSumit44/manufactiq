import { Lightbulb, ArrowRight } from "lucide-react";

interface SuggestedQuestionsProps {
  questions: string[];
  onSelectQuestion: (question: string) => void;
  loading?: boolean;
}

export default function SuggestedQuestions({
  questions,
  onSelectQuestion,
  loading = false,
}: SuggestedQuestionsProps) {
  if (!questions || questions.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb size={18} className="text-orange-600" />
        <p className="text-sm font-semibold text-gray-900">Common Questions</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {questions.map((question, idx) => (
          <button
            key={idx}
            onClick={() => onSelectQuestion(question)}
            disabled={loading}
            className="group relative text-left px-3 py-2.5 bg-white hover:bg-orange-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg border border-gray-200 hover:border-orange-300 transition-all"
          >
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-700 group-hover:text-gray-900">
                  {question}
                </p>
              </div>
              <ArrowRight
                size={14}
                className="text-orange-600 opacity-0 group-hover:opacity-100 flex-shrink-0 mt-0.5 transition-opacity"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
