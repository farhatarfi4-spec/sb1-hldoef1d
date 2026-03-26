import { Settings2, Volume2 } from 'lucide-react';
import type { DetectorSettings } from '../types/detector';

interface ControlPanelProps {
  settings: DetectorSettings;
  onSettingsChange: (settings: DetectorSettings) => void;
  isActive: boolean;
}

export function ControlPanel({ settings, onSettingsChange, isActive }: ControlPanelProps) {
  const handleChange = (key: keyof DetectorSettings, value: number) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center gap-2 mb-4">
        <Settings2 size={20} className="text-blue-400" />
        <h3 className="text-white font-semibold text-sm">DETECTOR SETTINGS</h3>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-gray-300 text-sm">Ground Balance</label>
            <span className="text-white font-mono text-sm">{settings.groundBalance}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.groundBalance}
            onChange={(e) => handleChange('groundBalance', parseInt(e.target.value))}
            disabled={isActive}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Min</span>
            <span>Neutral</span>
            <span>Max</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-gray-300 text-sm">Sensitivity</label>
            <span className="text-white font-mono text-sm">{settings.sensitivity}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.sensitivity}
            onChange={(e) => handleChange('sensitivity', parseInt(e.target.value))}
            disabled={isActive}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500 disabled:opacity-50"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-gray-300 text-sm">Discrimination</label>
            <span className="text-white font-mono text-sm">{settings.discrimination}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.discrimination}
            onChange={(e) => handleChange('discrimination', parseInt(e.target.value))}
            disabled={isActive}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500 disabled:opacity-50"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>All Metals</span>
            <span>Selective</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-gray-300 text-sm">Threshold</label>
            <span className="text-white font-mono text-sm">{settings.threshold}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.threshold}
            onChange={(e) => handleChange('threshold', parseInt(e.target.value))}
            disabled={isActive}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 disabled:opacity-50"
          />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Volume2 size={16} className="text-gray-400" />
            <label className="text-gray-300 text-sm">Volume</label>
            <span className="text-white font-mono text-sm ml-auto">{settings.volume}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.volume}
            onChange={(e) => handleChange('volume', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>
      </div>
    </div>
  );
}
