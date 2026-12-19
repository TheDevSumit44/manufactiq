import { FileText, ExternalLink } from "lucide-react";

export interface Source {
  doc: string;
  page: number;
  section: string;
  version: string;
}

interface SourcePanelProps {
  sources: Source[];
  onOpenDocument?: (source: Source) => void;
}

export default function SourcePanel({ sources, onOpenDocument }: SourcePanelProps) {
  if (!sources || sources.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <FileText size={16} className="text-gray-600" />
        <p className="text-xs font-semibold text-gray-600 uppercase">Source References</p>
      </div>
      
      {sources.map((source, idx) => (
        <div
          key={idx}
          className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{source.doc}</p>
              <p className="text-xs text-gray-600 mt-2">
                <span className="font-medium">Page {source.page}</span> • 
                <span className="ml-1 font-medium">Section {source.section}</span> • 
                <span className="ml-1">v{source.version}</span>
              </p>
            </div>
            <button
              onClick={() => onOpenDocument?.(source)}
              className="px-3 py-1.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-xs font-semibold flex items-center gap-2 flex-shrink-0 whitespace-nowrap"
            >
              <ExternalLink size={14} />
              Open
            </button>
          </div>
          
          {/* Confidence Indicator */}
          <div className="mt-3 flex items-center gap-2">
            <div className="text-xs text-gray-600">Confidence:</div>
            <div className="flex-1 bg-gray-200 rounded-full h-1.5 max-w-xs">
              <div
                className="bg-green-500 h-full rounded-full"
                style={{ width: "85%" }}
              ></div>
            </div>
            <span className="text-xs font-semibold text-green-700">85%</span>
          </div>
        </div>
      ))}
    </div>
  );
}
