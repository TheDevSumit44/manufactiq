import { Factory } from "lucide-react";

interface MachineInfoProps {
  machineId: string;
  manufacturer?: string;
  model?: string;
  documentVersion?: string;
  lastUpdated?: string;
}

export default function MachineInfo({
  machineId,
  manufacturer = "Haas",
  model = "CNC",
  documentVersion = "Latest",
  lastUpdated,
}: MachineInfoProps) {
  return (
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-orange-100 rounded-lg">
            <Factory size={18} className="text-orange-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              <p className="text-lg font-bold text-gray-900">{machineId}</p>
              <p className="text-xs text-gray-600">({manufacturer} {model})</p>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Documentation: <span className="font-semibold">{documentVersion}</span>
            </p>
            {lastUpdated && (
              <p className="text-xs text-gray-500 mt-0.5">Updated: {lastUpdated}</p>
            )}
          </div>
        </div>
        
        {/* Status Badge */}
        <div className="flex items-center gap-2 px-2.5 py-1.5 bg-green-100 rounded-lg">
          <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
          <span className="text-xs font-semibold text-green-700">Ready</span>
        </div>
      </div>
    </div>
  );
}
