import { useState, useEffect } from 'react';
import { Play, Pause, Save, Radio } from 'lucide-react';
import { SignalDisplay } from './components/SignalDisplay';
import { TargetDisplay } from './components/TargetDisplay';
import { ControlPanel } from './components/ControlPanel';
import { FindsHistory } from './components/FindsHistory';
import { useDetectorSimulation } from './hooks/useDetectorSimulation';
import { supabase } from './lib/supabase';
import type { DetectorSettings, DetectorFind } from './types/detector';

function App() {
  const [settings, setSettings] = useState<DetectorSettings>({
    groundBalance: 50,
    sensitivity: 75,
    discrimination: 30,
    threshold: 25,
    volume: 70,
  });

  const [isActive, setIsActive] = useState(false);
  const [finds, setFinds] = useState<DetectorFind[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isGuest, setIsGuest] = useState(true);

  const { signalData, targetType, depth, confidence } = useDetectorSimulation(settings, isActive);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUserId(user.id);
      setIsGuest(false);
      loadFinds(user.id);
    }
  };

  const loadFinds = async (uid: string) => {
    if (!sessionId) return;

    const { data } = await supabase
      .from('detector_finds')
      .select('*')
      .eq('user_id', uid)
      .eq('session_id', sessionId)
      .order('created_at', { ascending: false });

    if (data) {
      setFinds(data.map(f => ({
        id: f.id,
        targetType: f.target_type,
        signalStrength: f.signal_strength,
        depth: f.depth,
        conductivity: f.conductivity,
        ferrous: f.ferrous,
        timestamp: f.created_at,
        notes: f.notes || undefined,
      })));
    }
  };

  const startSession = async () => {
    setIsActive(true);

    if (!isGuest && userId) {
      const { data } = await supabase
        .from('detector_sessions')
        .insert({
          user_id: userId,
          ground_balance: settings.groundBalance,
          sensitivity: settings.sensitivity,
          discrimination: settings.discrimination,
        })
        .select()
        .single();

      if (data) {
        setSessionId(data.id);
      }
    }
  };

  const stopSession = async () => {
    setIsActive(false);

    if (!isGuest && userId && sessionId) {
      await supabase
        .from('detector_sessions')
        .update({ ended_at: new Date().toISOString() })
        .eq('id', sessionId);
    }
  };

  const saveFind = async () => {
    if (confidence < 40 || targetType === 'unknown') {
      return;
    }

    const newFind: DetectorFind = {
      id: crypto.randomUUID(),
      targetType,
      signalStrength: signalData.strength,
      depth,
      conductivity: signalData.conductivity,
      ferrous: signalData.ferrous,
      timestamp: new Date().toISOString(),
    };

    setFinds(prev => [newFind, ...prev]);

    if (!isGuest && userId && sessionId) {
      await supabase.from('detector_finds').insert({
        session_id: sessionId,
        user_id: userId,
        target_type: targetType,
        signal_strength: Math.round(signalData.strength),
        depth,
        conductivity: signalData.conductivity,
        ferrous: signalData.ferrous,
      });
    }
  };

  const deleteFind = async (id: string) => {
    setFinds(prev => prev.filter(f => f.id !== id));

    if (!isGuest && userId) {
      await supabase.from('detector_finds').delete().eq('id', id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-3 rounded-lg">
              <Radio size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">STM32Pi Metal Detector</h1>
              <p className="text-gray-400 text-sm">Professional Ground Expert System</p>
            </div>
          </div>

          <div className="flex gap-2">
            {!isActive ? (
              <button
                onClick={startSession}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold transition-colors"
              >
                <Play size={20} />
                START DETECTING
              </button>
            ) : (
              <>
                <button
                  onClick={saveFind}
                  disabled={confidence < 40}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold transition-colors"
                >
                  <Save size={20} />
                  SAVE FIND
                </button>
                <button
                  onClick={stopSession}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold transition-colors"
                >
                  <Pause size={20} />
                  STOP
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <SignalDisplay signalData={signalData} isActive={isActive} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TargetDisplay
                targetType={targetType}
                depth={depth}
                confidence={confidence}
              />
              <ControlPanel
                settings={settings}
                onSettingsChange={setSettings}
                isActive={isActive}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <FindsHistory finds={finds} onDeleteFind={deleteFind} />
          </div>
        </div>

        {isGuest && (
          <div className="mt-4 bg-yellow-900 border border-yellow-700 rounded-lg p-4 text-yellow-100">
            <p className="text-sm">
              <strong>Guest Mode:</strong> Finds are stored locally only. Sign in to save your finds to the cloud.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
