import { useState, useEffect, useCallback } from 'react';
import type { SignalData, TargetType, DetectorSettings } from '../types/detector';

export function useDetectorSimulation(settings: DetectorSettings, isActive: boolean) {
  const [signalData, setSignalData] = useState<SignalData>({
    strength: 0,
    conductivity: 50,
    phase: 0,
    ferrous: false,
  });

  const [targetType, setTargetType] = useState<TargetType>('unknown');
  const [depth, setDepth] = useState<number>(0);
  const [confidence, setConfidence] = useState<number>(0);

  const generateRandomTarget = useCallback(() => {
    const targets: Array<{ type: TargetType; conductivity: number; ferrous: boolean }> = [
      { type: 'gold', conductivity: 85, ferrous: false },
      { type: 'silver', conductivity: 95, ferrous: false },
      { type: 'copper', conductivity: 90, ferrous: false },
      { type: 'bronze', conductivity: 70, ferrous: false },
      { type: 'aluminum', conductivity: 60, ferrous: false },
      { type: 'iron', conductivity: 40, ferrous: true },
    ];

    const target = targets[Math.floor(Math.random() * targets.length)];
    const randomDepth = Math.floor(Math.random() * 30) + 5;
    const baseStrength = Math.max(10, 100 - randomDepth * 2);
    const conductivityVariance = Math.floor(Math.random() * 20) - 10;
    const actualConductivity = Math.max(0, Math.min(100, target.conductivity + conductivityVariance));

    const shouldReject = target.ferrous && settings.discrimination > Math.random() * 100;

    if (shouldReject) {
      return null;
    }

    return {
      type: target.type,
      depth: randomDepth,
      conductivity: actualConductivity,
      ferrous: target.ferrous,
      strength: baseStrength,
    };
  }, [settings.discrimination]);

  useEffect(() => {
    if (!isActive) {
      setSignalData({ strength: 0, conductivity: 50, phase: 0, ferrous: false });
      setConfidence(0);
      return;
    }

    const interval = setInterval(() => {
      const hasTarget = Math.random() < 0.15;

      if (hasTarget) {
        const target = generateRandomTarget();

        if (target) {
          const sensitivityMultiplier = settings.sensitivity / 100;
          const adjustedStrength = Math.min(100, target.strength * (0.5 + sensitivityMultiplier * 0.5));
          const noise = (Math.random() - 0.5) * (100 - settings.threshold) * 0.3;

          setSignalData({
            strength: Math.max(0, Math.min(100, adjustedStrength + noise)),
            conductivity: target.conductivity,
            phase: target.ferrous ? 180 : 45,
            ferrous: target.ferrous,
          });

          setTargetType(target.type);
          setDepth(target.depth);
          setConfidence(Math.floor(Math.min(95, 60 + settings.sensitivity * 0.35)));
        } else {
          const noise = Math.random() * 15;
          setSignalData({
            strength: noise,
            conductivity: 50,
            phase: 0,
            ferrous: true,
          });
          setTargetType('iron');
          setConfidence(20);
        }
      } else {
        const noise = Math.random() * (100 - settings.threshold) * 0.15;
        setSignalData({
          strength: noise,
          conductivity: 50 + (Math.random() - 0.5) * 20,
          phase: Math.random() * 180,
          ferrous: Math.random() > 0.5,
        });

        if (noise < settings.threshold * 0.3) {
          setConfidence(0);
          setTargetType('unknown');
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, settings, generateRandomTarget]);

  return { signalData, targetType, depth, confidence };
}
