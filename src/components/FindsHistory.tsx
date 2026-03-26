import { History, Trash2, MapPin } from 'lucide-react';
import type { DetectorFind } from '../types/detector';

interface FindsHistoryProps {
  finds: DetectorFind[];
  onDeleteFind: (id: string) => void;
}

export function FindsHistory({ finds, onDeleteFind }: FindsHistoryProps) {
  const getTargetColor = (type: string) => {
    const colors: Record<string, string> = {
      gold: 'text-yellow-500',
      silver: 'text-gray-300',
      copper: 'text-orange-600',
      bronze: 'text-amber-700',
      aluminum: 'text-gray-400',
      iron: 'text-red-600',
    };
    return colors[type] || 'text-gray-500';
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center gap-2 mb-4">
        <History size={20} className="text-green-400" />
        <h3 className="text-white font-semibold text-sm">SESSION FINDS ({finds.length})</h3>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {finds.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MapPin size={48} className="mx-auto mb-2 opacity-50" />
            <p>No finds yet. Start detecting!</p>
          </div>
        ) : (
          finds.map((find) => (
            <div
              key={find.id}
              className="bg-black rounded p-3 flex items-center justify-between hover:bg-gray-950 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-bold text-sm ${getTargetColor(find.targetType)}`}>
                    {find.targetType.toUpperCase()}
                  </span>
                  {find.ferrous && (
                    <span className="text-xs bg-red-900 text-red-200 px-2 py-0.5 rounded">FE</span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs text-gray-400">
                  <div>Depth: <span className="text-white">{find.depth}cm</span></div>
                  <div>Signal: <span className="text-white">{find.signalStrength}%</span></div>
                  <div>Cond: <span className="text-white">{find.conductivity}</span></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {new Date(find.timestamp).toLocaleTimeString()}
                </div>
              </div>
              <button
                onClick={() => onDeleteFind(find.id)}
                className="text-red-500 hover:text-red-400 p-2 hover:bg-red-950 rounded transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      {finds.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-black rounded p-2 text-center">
              <div className="text-gray-400">Total Finds</div>
              <div className="text-white font-bold text-lg">{finds.length}</div>
            </div>
            <div className="bg-black rounded p-2 text-center">
              <div className="text-gray-400">Avg Depth</div>
              <div className="text-white font-bold text-lg">
                {Math.round(finds.reduce((acc, f) => acc + f.depth, 0) / finds.length)}cm
              </div>
            </div>
            <div className="bg-black rounded p-2 text-center">
              <div className="text-gray-400">Non-Ferrous</div>
              <div className="text-white font-bold text-lg">
                {finds.filter(f => !f.ferrous).length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
