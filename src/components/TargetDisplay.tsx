import { Coins, Diamond, Wrench, AlertCircle } from 'lucide-react';
import type { TargetType } from '../types/detector';

interface TargetDisplayProps {
  targetType: TargetType;
  depth: number;
  confidence: number;
}

const targetIcons: Record<TargetType, { icon: typeof Coins; color: string; name: string }> = {
  gold: { icon: Coins, color: 'text-yellow-500', name: 'GOLD' },
  silver: { icon: Diamond, color: 'text-gray-300', name: 'SILVER' },
  copper: { icon: Coins, color: 'text-orange-600', name: 'COPPER' },
  bronze: { icon: Coins, color: 'text-amber-700', name: 'BRONZE' },
  aluminum: { icon: Wrench, color: 'text-gray-400', name: 'ALUMINUM' },
  iron: { icon: Wrench, color: 'text-red-600', name: 'IRON' },
  unknown: { icon: AlertCircle, color: 'text-gray-500', name: 'UNKNOWN' },
};

export function TargetDisplay({ targetType, depth, confidence }: TargetDisplayProps) {
  const target = targetIcons[targetType];
  const Icon = target.icon;

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-white font-semibold mb-4 text-sm">TARGET IDENTIFICATION</h3>

      <div className="flex items-center justify-center mb-6">
        <div className={`${target.color} bg-gray-950 rounded-full p-8`}>
          <Icon size={64} strokeWidth={1.5} />
        </div>
      </div>

      <div className="text-center mb-6">
        <div className={`${target.color} text-2xl font-bold mb-1`}>{target.name}</div>
        <div className="text-gray-400 text-sm">Confidence: {confidence}%</div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black rounded p-3 text-center">
          <div className="text-gray-400 text-xs mb-1">DEPTH</div>
          <div className="text-white text-xl font-bold">{depth} cm</div>
        </div>
        <div className="bg-black rounded p-3 text-center">
          <div className="text-gray-400 text-xs mb-1">QUALITY</div>
          <div className={`text-xl font-bold ${
            confidence > 80 ? 'text-green-500' :
            confidence > 60 ? 'text-yellow-500' :
            'text-red-500'
          }`}>
            {confidence > 80 ? 'HIGH' : confidence > 60 ? 'MED' : 'LOW'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-black rounded p-2">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>Signal Confidence</span>
          <span>{confidence}%</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              confidence > 80 ? 'bg-green-500' :
              confidence > 60 ? 'bg-yellow-500' :
              'bg-red-500'
            }`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </div>
  );
}
