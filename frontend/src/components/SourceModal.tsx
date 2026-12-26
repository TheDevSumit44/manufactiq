import { X, FileText } from "lucide-react";

interface SourceChunk {
  chunk_id: number;
  relevance_score: number;
  content: string;
}

interface SourceModalProps {
  chunks: SourceChunk[];
  isOpen: boolean;
  onClose: () => void;
}

export default function SourceModal({ chunks, isOpen, onClose }: SourceModalProps) {
  if (!isOpen || !chunks || chunks.length === 0) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={24} className="text-white" />
            <h2 className="text-xl font-bold text-white">Source References from PDF</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-500 rounded-lg transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {chunks.map((chunk, idx) => (
            <div
              key={idx}
              className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-blue-900">
                  Chunk {chunk.chunk_id}
                </h3>
                <span className="inline-block bg-blue-200 text-blue-900 px-3 py-1 rounded-full text-xs font-medium">
                  Relevance: {(chunk.relevance_score * 100).toFixed(1)}%
                </span>
              </div>

              {/* Content with better spacing */}
              <div className="text-sm text-blue-800 leading-relaxed whitespace-pre-wrap break-words">
                {chunk.content}
              </div>

              {/* Divider */}
              {idx < chunks.length - 1 && (
                <div className="mt-4 pt-4 border-t border-blue-200" />
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
