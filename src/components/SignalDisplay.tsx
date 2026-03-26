import { useEffect, useRef } from 'react';
import type { SignalData } from '../types/detector';

interface SignalDisplayProps {
  signalData: SignalData;
  isActive: boolean;
}

export function SignalDisplay({ signalData, isActive }: SignalDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dataPointsRef = useRef<number[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (isActive) {
      dataPointsRef.current.push(signalData.strength);
      if (dataPointsRef.current.length > 150) {
        dataPointsRef.current.shift();
      }
    }

    const width = canvas.width;
    const height = canvas.height;

    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i < height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    const dataPoints = dataPointsRef.current;
    if (dataPoints.length < 2) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#22c55e');
    gradient.addColorStop(0.5, '#eab308');
    gradient.addColorStop(1, '#ef4444');

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;
    ctx.beginPath();

    const stepX = width / 150;
    const startIndex = Math.max(0, dataPoints.length - 150);

    dataPoints.forEach((point, index) => {
      const x = (index - startIndex) * stepX;
      const y = height - (point / 100) * height;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    ctx.fillStyle = signalData.ferrous ? '#ef4444' : '#22c55e';
    ctx.fillRect(10, 10, 15, 15);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px monospace';
    ctx.fillText(signalData.ferrous ? 'FE' : 'NF', 30, 22);
    ctx.fillText(`${signalData.strength}%`, width - 60, 22);
  }, [signalData, isActive]);

  return (
    <div className="bg-black rounded-lg p-4 border border-gray-700">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-white font-semibold text-sm">SIGNAL ANALYSIS</h3>
        <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`}></div>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={200}
        className="w-full rounded"
      />
      <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
        <div className="bg-gray-900 p-2 rounded">
          <div className="text-gray-400">Conductivity</div>
          <div className="text-white font-bold">{signalData.conductivity}</div>
        </div>
        <div className="bg-gray-900 p-2 rounded">
          <div className="text-gray-400">Phase</div>
          <div className="text-white font-bold">{signalData.phase}°</div>
        </div>
        <div className="bg-gray-900 p-2 rounded">
          <div className="text-gray-400">Type</div>
          <div className="text-white font-bold">{signalData.ferrous ? 'Ferrous' : 'Non-Ferrous'}</div>
        </div>
      </div>
    </div>
  );
}
