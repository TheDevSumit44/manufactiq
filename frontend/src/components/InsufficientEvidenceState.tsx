import { AlertCircle, Lightbulb } from "lucide-react";

interface InsufficientEvidenceStateProps {
  question: string;
  machine: string;
  onEscalate: () => void;
}

export default function InsufficientEvidenceState({
  question,
  machine,
  onEscalate,
}: InsufficientEvidenceStateProps) {
  return (
    <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6 text-center">
      <AlertCircle size={48} className="text-amber-600 mx-auto mb-4" />
      
      <h3 className="text-lg font-bold text-gray-900 mb-2">
        Unable to Find Sufficient Information
      </h3>
      
      <p className="text-sm text-gray-700 mb-4">
        I couldn't find reliable supporting documentation for your question about{" "}
        <span className="font-semibold">"{question}"</span> on{" "}
        <span className="font-semibold">{machine}</span>.
      </p>
      
      <div className="bg-white rounded-lg p-4 mb-4 text-left border border-amber-100">
        <div className="flex gap-2 mb-3">
          <Lightbulb size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-900 mb-1">What this means</p>
            <p className="text-sm text-amber-800">
              This could indicate a knowledge gap in the documentation or that your question requires expert review. 
              Consider escalating to a manufacturing engineer.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600 mb-6">
        <p>✓ The system searched available documentation</p>
        <p>✓ No confident match was found</p>
        <p>✓ An engineer will help you find the answer</p>
      </div>

      <button
        onClick={onEscalate}
        className="px-6 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold text-sm"
      >
        Escalate to Engineer
      </button>
    </div>
  );
}
