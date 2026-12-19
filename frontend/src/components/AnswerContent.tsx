import { AlertTriangle, CheckCircle } from "lucide-react";

interface AnswerContentProps {
  shortAnswer: string;
  procedure?: string[];
  warnings?: string[];
  relatedInfo?: string;
}

export default function AnswerContent({
  shortAnswer,
  procedure,
  warnings,
  relatedInfo,
}: AnswerContentProps) {
  return (
    <div className="space-y-6">
      {/* Short Answer */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
          <CheckCircle size={16} className="text-green-600" />
          Quick Answer
        </h4>
        <p className="text-sm text-gray-700 leading-relaxed bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
          {shortAnswer}
        </p>
      </div>

      {/* Procedure Steps */}
      {procedure && procedure.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Procedure Steps</h4>
          <ol className="space-y-2">
            {procedure.map((step, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-orange-100 text-orange-700 font-semibold text-xs flex-shrink-0">
                  {idx + 1}
                </span>
                <span className="text-sm text-gray-700 pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Warnings */}
      {warnings && warnings.length > 0 && (
        <div className="space-y-3">
          {warnings.map((warning, idx) => (
            <div
              key={idx}
              className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg flex gap-3"
            >
              <AlertTriangle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-red-900 mb-1">Safety Alert</p>
                <p className="text-sm text-red-800">{warning}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Related Information */}
      {relatedInfo && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-xs font-semibold text-blue-900 mb-1">Additional Info</p>
          <p className="text-sm text-blue-800 leading-relaxed">{relatedInfo}</p>
        </div>
      )}
    </div>
  );
}
