import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { HEROES_DATA, LOCALES } from '../data/multiverseData';
import { Zap, Volume2, Swords, Shield, Sparkles, RefreshCw, Trophy, Radio } from 'lucide-react';

export default function Playground({ onAddToast }) {
  const [selectedHero, setSelectedHero] = useState(HEROES_DATA[0]);
  const [combatOpponent, setCombatOpponent] = useState(HEROES_DATA[1]);
  const [battleLogs, setBattleLogs] = useState([]);
  const [isBattling, setIsBattling] = useState(false);
  const [winner, setWinner] = useState(null);

  // Web Audio API Synthesizer for soundboard sound effects
  const playSoundEffect = (type) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === 'repulsor') {
        // High to low laser chirp
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.35);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'batarang') {
        // Swift whoosh
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(600, now + 0.15);
        osc.frequency.linearRampToValueAtTime(200, now + 0.3);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'thunder') {
        // Low rumble thunder
        osc.type = 'square';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.6);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      } else if (type === 'speedforce') {
        // Rising sonic boom
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.4);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      }
    } catch (e) {
      // AudioContext not allowed without gesture or unsupported
    }
  };

  const handleSpeak = (text) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = selectedHero.universe === 'DC' ? 0.8 : 1.1;
      window.speechSynthesis.speak(utterance);
    }
    if (onAddToast) {
      onAddToast(`Playing soundboard quote: "${text}"`, 'info');
    }
  };

  // Run Battle Simulation between Hero and Opponent
  const runBattle = () => {
    setIsBattling(true);
    setBattleLogs([]);
    setWinner(null);

    playSoundEffect('repulsor');

    const h1Score = selectedHero.stats.strength + selectedHero.stats.intelligence + selectedHero.stats.durability;
    const h2Score = combatOpponent.stats.strength + combatOpponent.stats.intelligence + combatOpponent.stats.durability;

    const logs = [
      `Initiating Danger Room duel between ${selectedHero.name} (${selectedHero.universe}) and ${combatOpponent.name} (${combatOpponent.universe})!`,
      `Round 1: ${selectedHero.name} deploys signature ability: ${selectedHero.abilities[0]}.`,
      `Round 2: ${combatOpponent.name} counters with ${combatOpponent.abilities[0]}!`,
      `Round 3: Power calculation — ${selectedHero.name} (${h1Score} pts) vs ${combatOpponent.name} (${h2Score} pts).`
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < logs.length) {
        setBattleLogs(prev => [...prev, logs[step]]);
        playSoundEffect(step % 2 === 0 ? 'thunder' : 'batarang');
        step++;
      } else {
        clearInterval(interval);
        setIsBattling(false);
        const winHero = h1Score >= h2Score ? selectedHero : combatOpponent;
        setWinner(winHero);
        playSoundEffect('speedforce');
        if (onAddToast) {
          onAddToast(`Battle Complete! Victor: ${winHero.name} (${winHero.universe})`, 'success');
        }
      }
    }, 450);
  };

  return (
    <div id="playground-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Interactive Battle Arena & Dialogue Sandbox ⚡" category="Interactive Playground" />

      {/* Hero Intro */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 font-extrabold text-xs">
          <Zap className="w-3.5 h-3.5" />
          <span>Danger Room &amp; Speed Force Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Interactive Battle Arena &amp; Dialogue Sandbox ⚡
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium max-w-3xl leading-relaxed">
          Inspect superhero combat quotes, trigger live soundboard audio synthesizers, and simulate multiverse duel matchups between Marvel and DC legends.
        </p>
      </div>

      {/* Hero Selection Matrix */}
      <div className="p-6 rounded-2xl bg-[#0b101d] border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
            <span>Superhero Iconic Dialogues Matrix</span>
          </h2>
          <span className="text-xs font-bold text-slate-500">Click any hero to summon quote</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
          {HEROES_DATA.map(hero => {
            const isSelected = selectedHero.id === hero.id;
            return (
              <button
                key={hero.id}
                onClick={() => {
                  setSelectedHero(hero);
                  handleSpeak(hero.quote);
                }}
                className={`p-3 rounded-xl border text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-100 text-slate-900 border-white shadow-lg scale-105'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span className="text-xl">{hero.avatar}</span>
                <span className="truncate">{hero.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Hero Dialogue Display */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-2xl">
              {selectedHero.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-black text-white">{selectedHero.name}</span>
                <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                  {selectedHero.universe}
                </span>
              </div>
              <p className="text-xs text-amber-300 font-semibold italic mt-0.5">
                &ldquo;{selectedHero.quote}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => handleSpeak(selectedHero.quote)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-amber-400" />
              <span>Voice Speech</span>
            </button>
          </div>
        </div>
      </div>

      {/* Web Audio Soundboard Synthesizer */}
      <div className="p-6 rounded-2xl bg-[#0b101d] border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
          <Radio className="w-4 h-4 text-sky-400" />
          <span>Multiverse Audio Synthesizer Soundboard (Web Audio API)</span>
        </h3>
        <p className="text-xs text-slate-400">
          Synthesizes authentic procedural wave frequencies directly in browser memory without external audio files.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => {
              playSoundEffect('repulsor');
              onAddToast && onAddToast('Synthesized: Iron Man Arc Repulsor Beam (800Hz Sawtooth)', 'info');
            }}
            className="p-3.5 rounded-xl bg-slate-900 border border-red-500/30 hover:border-red-500 text-slate-200 text-xs font-bold flex flex-col items-center gap-1 transition hover:scale-105 cursor-pointer"
          >
            <span className="text-2xl">🤖</span>
            <span>Iron Man Repulsor</span>
            <span className="text-[10px] text-slate-500 font-mono">Sawtooth Sweep</span>
          </button>

          <button
            onClick={() => {
              playSoundEffect('batarang');
              onAddToast && onAddToast('Synthesized: Batman Batarang Aerial Whistle (300-600Hz)', 'info');
            }}
            className="p-3.5 rounded-xl bg-slate-900 border border-blue-500/30 hover:border-blue-500 text-slate-200 text-xs font-bold flex flex-col items-center gap-1 transition hover:scale-105 cursor-pointer"
          >
            <span className="text-2xl">🦇</span>
            <span>Batarang Strike</span>
            <span className="text-[10px] text-slate-500 font-mono">Triangle Whoosh</span>
          </button>

          <button
            onClick={() => {
              playSoundEffect('thunder');
              onAddToast && onAddToast('Synthesized: Thor Mjolnir Thunder Strike (120Hz Square)', 'info');
            }}
            className="p-3.5 rounded-xl bg-slate-900 border border-sky-500/30 hover:border-sky-500 text-slate-200 text-xs font-bold flex flex-col items-center gap-1 transition hover:scale-105 cursor-pointer"
          >
            <span className="text-2xl">⚡</span>
            <span>Thor Thunder</span>
            <span className="text-[10px] text-slate-500 font-mono">Square Rumble</span>
          </button>

          <button
            onClick={() => {
              playSoundEffect('speedforce');
              onAddToast && onAddToast('Synthesized: Flash Speed Force Sonic Boom (1400Hz Sine)', 'info');
            }}
            className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/30 hover:border-amber-500 text-slate-200 text-xs font-bold flex flex-col items-center gap-1 transition hover:scale-105 cursor-pointer"
          >
            <span className="text-2xl">🏃‍♂️</span>
            <span>Speed Force Surge</span>
            <span className="text-[10px] text-slate-500 font-mono">Sine Sonic</span>
          </button>
        </div>
      </div>

      {/* 1v1 Battle Arena Simulator */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-[#0d1424] border border-slate-800 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Swords className="w-5 h-5 text-red-500" />
            <h3 className="text-base font-black uppercase text-white">Danger Room 1v1 Duel Simulator</h3>
          </div>
          <button
            onClick={runBattle}
            disabled={isBattling}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition cursor-pointer ${
              isBattling
                ? 'bg-amber-600 text-white cursor-wait animate-pulse'
                : 'bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-500 hover:to-blue-500 text-white shadow-lg shadow-red-600/30 hover:scale-105'
            }`}
          >
            {isBattling ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Swords className="w-4 h-4" />
                <span>Commence Battle</span>
              </>
            )}
          </button>
        </div>

        {/* Combatants Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Fighter 1 */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-[11px] font-bold text-red-400 uppercase tracking-wider">
              Champion 1 (Active Hero)
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{selectedHero.avatar}</span>
              <div>
                <div className="text-base font-black text-white">{selectedHero.name}</div>
                <div className="text-xs text-slate-400">{selectedHero.universe} • {selectedHero.affiliation}</div>
              </div>
            </div>
            <div className="text-xs text-slate-300">
              Combat Index: <strong className="text-white font-mono">{selectedHero.stats.strength + selectedHero.stats.intelligence + selectedHero.stats.durability} pts</strong>
            </div>
          </div>

          {/* Fighter 2 / Opponent */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">
                Champion 2 (Challenger)
              </span>
              <select
                value={combatOpponent.id}
                onChange={(e) => setCombatOpponent(HEROES_DATA.find(h => h.id === e.target.value))}
                className="bg-slate-900 border border-slate-700 text-xs text-white rounded-lg px-2 py-1 focus:outline-none"
              >
                {HEROES_DATA.filter(h => h.id !== selectedHero.id).map(h => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.universe})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{combatOpponent.avatar}</span>
              <div>
                <div className="text-base font-black text-white">{combatOpponent.name}</div>
                <div className="text-xs text-slate-400">{combatOpponent.universe} • {combatOpponent.affiliation}</div>
              </div>
            </div>
            <div className="text-xs text-slate-300">
              Combat Index: <strong className="text-white font-mono">{combatOpponent.stats.strength + combatOpponent.stats.intelligence + combatOpponent.stats.durability} pts</strong>
            </div>
          </div>
        </div>

        {/* Live Battle Log Stream */}
        {battleLogs.length > 0 && (
          <div className="p-4 rounded-xl bg-black border border-slate-800 font-mono text-xs space-y-2">
            <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">
              Battle Simulation Telemetry:
            </div>
            {battleLogs.map((log, i) => (
              <div key={i} className="text-slate-300 flex items-start gap-2 animate-fadeIn">
                <span className="text-red-400 font-bold">&gt;</span>
                <span>{log}</span>
              </div>
            ))}

            {winner && (
              <div className="mt-4 p-3 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-bold flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>VICTOR DECLARED: {winner.name} ({winner.universe})!</span>
                </div>
                <span className="text-xs font-mono text-emerald-400">100% Deterministic Outcome</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

