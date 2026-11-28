/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  let ctx = null;
  let master = null;
  let warmFilter = null;
  let muted = false;

  // Lookahead scheduler state
  let bgmTimer = null;
  let bgmActiveKind = null;
  let bgmLoopStart = 0;
  let bgmScheduledBeat = 0;
  const scheduledNodes = new Set();

  // Authentic Rally-X / New Rally-X Note Tables: [beatStart, beatDur, midiNote]
  const START_LEAD = [[0.0,0.333,76],[0.333,0.167,78],[0.5,0.333,81],[0.833,0.5,85],[1.333,0.167,81],[1.5,0.5,78],[2.0,0.333,76],[2.333,0.167,78],[2.5,0.333,81],[2.833,0.5,84],[3.333,0.167,81],[3.5,0.5,78],[4.0,0.333,76],[4.333,0.167,78],[4.5,0.333,81],[4.833,0.5,85],[5.333,0.167,81],[5.5,0.333,85],[5.833,0.167,86],[6.0,0.333,88],[6.333,0.167,86],[6.5,0.333,84],[6.833,0.167,81],[7.0,0.333,84],[7.333,0.167,81]];
  const START_HARM = [[0.0,0.833,76],[0.833,0.5,73],[1.333,0.667,69],[2.0,0.833,76],[2.833,0.5,72],[3.333,0.667,69],[4.0,0.833,76],[4.833,0.5,73],[5.333,0.5,69],[5.833,0.167,76],[6.0,0.333,72],[6.333,0.167,69],[6.5,0.5,56],[7.0,0.333,68],[7.333,0.667,69]];
  const START_BASS = [[0.0,0.5,45],[0.5,0.333,57],[1.0,0.5,45],[1.5,0.333,57],[2.0,0.5,45],[2.5,0.333,57],[3.0,0.5,45],[3.5,0.333,57],[4.0,0.5,45],[4.5,0.333,57],[5.0,0.5,45],[5.5,0.333,57],[6.0,0.5,50],[6.5,0.333,52],[7.0,0.333,45],[7.333,0.167,57]];

  // Clean 64-beat New Rally-X main loop (151 BPM)
  const MAIN_LEAD = [[0.006,0.417,69],[0.496,0.458,69],[0.996,0.5,66],[1.496,0.5,64],[1.996,0.5,69],[2.996,1.0,72],[3.996,0.417,69],[4.496,0.458,69],[4.996,0.5,66],[5.496,0.5,64],[5.996,0.5,69],[6.996,1.0,66],[7.996,0.417,69],[8.496,0.458,69],[8.996,0.5,66],[9.496,0.5,64],[9.996,0.5,69],[10.496,0.5,72],[10.996,0.5,74],[11.496,0.5,75],[11.996,0.5,76],[12.496,0.25,75],[12.746,0.25,76],[12.996,0.25,75],[13.246,0.25,76],[13.496,0.25,75],[13.746,0.208,76],[13.996,0.75,76],[14.996,0.25,76],[15.246,0.25,74],[15.496,0.25,73],[15.746,0.25,71],[15.996,0.417,69],[16.496,0.458,69],[16.996,0.5,66],[17.496,0.5,64],[17.996,0.5,69],[18.996,1.0,72],[19.996,0.417,69],[20.496,0.458,69],[20.996,0.5,66],[21.496,0.5,64],[21.996,0.5,69],[22.996,1.0,66],[23.996,0.417,69],[24.496,0.458,69],[24.996,0.5,66],[25.496,0.5,64],[25.996,0.5,69],[26.496,0.5,72],[26.996,0.5,74],[27.496,0.5,75],[27.996,0.5,81],[28.496,0.25,76],[28.746,0.25,74],[28.996,0.5,72],[29.496,0.5,69],[29.996,0.5,67],[30.496,0.5,68],[30.996,0.583,69],[31.996,0.156,74],[32.142,0.833,76],[32.996,0.5,73],[33.496,0.5,76],[33.996,0.5,78],[34.496,0.5,73],[34.996,0.5,76],[35.496,0.5,78],[35.996,0.5,73],[36.496,0.5,71],[36.996,0.5,69],[37.496,0.5,66],[37.996,2.0,69],[39.996,0.5,66],[40.496,0.5,69],[40.996,0.5,71],[41.496,0.5,69],[41.996,0.5,73],[42.496,0.5,71],[42.996,0.5,69],[43.496,0.5,71],[43.996,0.5,73],[44.496,1.0,69],[45.496,0.5,66],[45.996,1.938,64],[47.996,0.052,69],[48.038,0.938,76],[48.996,0.5,73],[49.496,0.5,76],[49.996,0.5,78],[50.496,0.5,73],[50.996,0.5,76],[51.496,0.5,78],[51.996,0.5,73],[52.496,0.5,71],[52.996,0.5,69],[53.496,0.5,66],[53.996,2.0,69],[55.996,0.5,66],[56.496,0.5,69],[56.996,0.5,71],[57.496,0.5,69],[57.996,0.5,73],[58.496,0.5,71],[58.996,0.5,69],[59.496,0.5,71],[59.996,0.5,73],[60.496,1.0,69],[61.496,0.5,66],[61.996,1.75,64]];
  const MAIN_BASS = [[0.021,0.292,45],[0.521,0.292,45],[1.021,0.292,57],[1.521,0.292,57],[2.021,0.292,45],[2.521,0.292,45],[3.021,0.292,57],[3.521,0.292,57],[4.021,0.292,45],[4.521,0.292,45],[5.021,0.292,57],[5.521,0.292,57],[6.021,0.292,45],[6.521,0.292,45],[7.021,0.292,57],[7.521,0.292,57],[8.021,0.292,52],[8.521,0.292,52],[9.021,0.292,52],[9.521,0.292,52],[10.021,0.292,52],[10.521,0.292,52],[11.021,0.292,54],[11.521,0.292,56],[12.021,0.292,45],[12.521,0.292,45],[13.021,0.292,57],[13.521,0.292,57],[14.021,0.292,45],[14.521,0.292,45],[15.021,0.292,57],[15.521,0.292,57],[16.021,0.292,45],[16.521,0.292,45],[17.021,0.292,57],[17.521,0.292,57],[18.021,0.292,45],[18.521,0.292,45],[19.021,0.292,57],[19.521,0.292,57],[20.021,0.292,45],[20.521,0.292,45],[21.021,0.292,57],[21.521,0.292,57],[22.021,0.292,45],[22.521,0.292,45],[23.021,0.292,57],[23.521,0.292,57],[24.021,0.292,50],[24.521,0.292,50],[25.021,0.292,52],[25.521,0.292,52],[26.021,0.292,45],[26.521,0.292,57],[27.021,0.292,57],[28.021,0.292,45],[28.521,0.292,45],[29.021,0.292,57],[29.521,0.292,57],[30.021,0.292,45],[30.521,0.292,45],[31.021,0.292,57],[31.521,0.292,57],[32.021,0.292,45],[32.521,0.292,45],[33.021,0.292,57],[33.521,0.292,57],[34.021,0.292,45],[34.521,0.292,45],[35.021,0.292,57],[35.521,0.292,57],[36.021,0.292,50],[36.521,0.292,50],[37.021,0.292,50],[37.521,0.292,50],[38.021,0.292,50],[38.521,0.292,50],[39.021,0.292,50],[39.521,0.292,50],[40.021,0.292,45],[40.521,0.292,45],[41.021,0.292,57],[41.521,0.292,57],[42.021,0.292,45],[42.521,0.292,45],[43.021,0.292,57],[43.521,0.292,57],[44.021,0.292,45],[44.521,0.292,45],[45.021,0.292,57],[45.521,0.292,57],[46.021,0.292,45],[46.521,0.292,45],[47.021,0.292,57],[47.521,0.292,57],[48.021,0.292,45],[48.521,0.292,45],[49.021,0.292,57],[49.521,0.292,57],[50.021,0.292,45],[50.521,0.292,45],[51.021,0.292,57],[51.521,0.292,57],[52.021,0.292,50],[52.521,0.292,50],[53.021,0.292,50],[53.521,0.292,50],[54.021,0.292,50],[54.521,0.292,50],[55.021,0.292,50],[55.521,0.292,50],[56.021,0.292,45],[56.521,0.292,45],[57.021,0.292,57],[57.521,0.292,57],[58.021,0.292,45],[58.521,0.292,45],[59.021,0.292,57],[59.521,0.292,57],[60.544,0.292,45],[61.044,0.292,57],[61.544,0.292,57],[62.044,0.292,45],[62.544,0.292,45],[63.044,0.292,57],[63.544,0.292,57]];

  // 32-beat Challenging Stage loop (155 BPM)
  const CHAL_LEAD = [[0.0,0.5,71],[0.5,0.5,69],[1.0,0.5,59],[1.75,0.25,59],[2.0,0.25,66],[2.25,0.25,69],[2.75,0.25,71],[3.25,0.25,71],[3.75,0.25,69],[4.0,0.5,71],[4.5,0.5,69],[5.0,0.5,59],[5.75,0.25,59],[6.0,0.25,66],[6.25,0.25,69],[6.75,0.25,71],[7.25,0.25,71],[7.75,0.25,69],[8.0,0.5,71],[8.5,0.5,69],[9.0,0.5,59],[9.75,0.25,59],[10.0,0.25,66],[10.25,0.25,69],[10.75,0.25,71],[11.25,0.25,71],[11.75,0.25,69],[12.0,0.5,71],[12.5,0.5,69],[13.0,0.5,56],[13.75,0.25,56],[14.0,0.25,59],[14.25,0.25,62],[14.75,0.25,66],[15.25,0.25,66],[15.75,0.25,64],[16.0,0.5,66],[16.5,0.5,64],[17.0,0.5,56],[17.75,0.25,56],[18.0,0.25,59],[18.25,0.25,62],[18.75,0.25,66],[19.25,0.25,66],[19.75,0.25,64],[20.0,0.5,66],[20.5,0.5,64],[21.0,0.5,59],[21.75,0.25,59],[22.0,0.25,66],[22.25,0.25,69],[22.75,0.25,71],[23.25,0.25,71],[23.75,0.25,69],[24.0,0.5,71],[24.5,0.5,69],[25.0,0.5,59],[25.75,0.25,59],[26.0,0.25,66],[26.25,0.25,69],[26.75,0.25,71],[27.25,0.25,71],[27.75,0.25,69],[28.0,0.5,71],[28.5,0.5,69],[29.0,0.5,59],[29.75,0.25,59],[30.0,0.25,66],[30.25,0.25,69],[30.75,0.25,71],[31.25,0.25,71],[31.75,0.25,69]];

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.38;

      if (ctx.createBiquadFilter) {
        warmFilter = ctx.createBiquadFilter();
        warmFilter.type = 'lowpass';
        warmFilter.frequency.value = 2800;
        warmFilter.Q.value = 0.7;
        master.connect(warmFilter);
        warmFilter.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  if (typeof window !== 'undefined') {
    const unlock = () => ensureContext();
    window.addEventListener('pointerdown', unlock, { capture: true, passive: true });
    window.addEventListener('keydown', unlock, { capture: true, passive: true });
    window.addEventListener('touchstart', unlock, { capture: true, passive: true });
  }

  function scheduleOscAt(freq, startTime, duration, type = 'square', vol = 0.22, trackNode = true) {
    const c = ensureContext();
    if (!c || muted || !freq || duration <= 0) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    const atk = Math.min(0.005, duration * 0.2);
    const rel = Math.min(0.014, duration * 0.35);
    const sustainEnd = Math.max(startTime + atk, startTime + duration - rel);

    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + atk);
    g.gain.setValueAtTime(vol, sustainEnd);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(g);
    g.connect(master);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
    if (trackNode) {
      scheduledNodes.add(osc);
      osc.onended = () => scheduledNodes.delete(osc);
    }
  }

  function clearScheduledNodes() {
    for (const osc of scheduledNodes) {
      try {
        osc.stop();
        osc.disconnect();
      } catch (_) {}
    }
    scheduledNodes.clear();
  }

  function tone(freq, duration, type = 'square', vol = 0.28, delay = 0, slideTo = null) {
    const c = ensureContext();
    if (!c || muted || !freq) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }
    const atk = Math.min(0.005, duration * 0.2);
    const rel = Math.min(0.014, duration * 0.35);
    const sustainEnd = Math.max(now + atk, now + duration - rel);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + atk);
    g.gain.setValueAtTime(vol, sustainEnd);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function noiseBurst(duration, vol = 0.35, filterFreq = 900) {
    const c = ensureContext();
    if (!c || muted) return;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, c.currentTime);
    filter.frequency.exponentialRampToValueAtTime(110, c.currentTime + duration);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start();
  }

  // Clean no-op engine stubs so game.js stays 100% compatible without sawtooth hum
  function startEngine() {}
  function setEngineLowFuel() {}
  function stopEngine() {}

  function scheduleBeatRange(kind, fromBeat, toBeat, secPerBeat) {
    const loopLen = kind === 'challenging' ? 32 : 64;

    const scheduleList = (notes, type, vol) => {
      for (let i = 0; i < notes.length; i++) {
        const [bStart, bDur, midi] = notes[i];
        const baseCycle = Math.floor(fromBeat / loopLen);
        for (let cyc = baseCycle; cyc <= baseCycle + 1; cyc++) {
          const absBeat = cyc * loopLen + bStart;
          if (absBeat >= fromBeat && absBeat < toBeat) {
            const t = bgmLoopStart + absBeat * secPerBeat;
            const durSec = Math.max(0.03, bDur * secPerBeat * 0.92);
            scheduleOscAt(midiToFreq(midi), t, durSec, type, vol, true);
          }
        }
      }
    };

    if (kind === 'challenging') {
      scheduleList(CHAL_LEAD, 'square', 0.22);
      const startInt = Math.ceil(fromBeat * 2);
      const endInt = Math.floor(toBeat * 2);
      for (let k = startInt; k < endInt; k++) {
        const b = k * 0.5;
        const bassMidi = (k % 8 < 4) ? 47 : 42;
        scheduleOscAt(midiToFreq(bassMidi), bgmLoopStart + b * secPerBeat, 0.42 * secPerBeat, 'triangle', 0.30, true);
      }
    } else {
      scheduleList(MAIN_LEAD, 'square', 0.22);
      scheduleList(MAIN_BASS, 'triangle', 0.34);
    }
  }

  function startBgm(kind = 'main', _edition = '1980') {
    stopBgm();
    const c = ensureContext();
    if (!c) return;
    if (c.state === 'suspended') {
      c.resume().catch(() => {});
    }

    bgmActiveKind = kind;
    const bpm = kind === 'challenging' ? 155 : 151;
    const secPerBeat = 60 / bpm;
    bgmLoopStart = c.currentTime + 0.04;
    bgmScheduledBeat = 0;

    const tick = () => {
      const cur = ensureContext();
      if (muted || !cur || !bgmActiveKind) return;
      if (cur.state !== 'running') return;

      const elapsed = cur.currentTime - bgmLoopStart;
      if (elapsed < -0.5) {
        bgmLoopStart = cur.currentTime + 0.02;
        bgmScheduledBeat = 0;
      }
      const lookaheadBeats = (Math.max(0, cur.currentTime - bgmLoopStart) + 0.16) / secPerBeat;
      if (lookaheadBeats > bgmScheduledBeat) {
        scheduleBeatRange(bgmActiveKind, bgmScheduledBeat, lookaheadBeats, secPerBeat);
        bgmScheduledBeat = lookaheadBeats;
      }
    };

    tick();
    bgmTimer = setInterval(tick, 35);
  }

  function stopBgm() {
    bgmActiveKind = null;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    clearScheduledNodes();
  }

  function setMuted(nextMuted) {
    muted = !!nextMuted;
    if (muted) clearScheduledNodes();
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : 0.38, ctx.currentTime, 0.02);
    }
  }

  function isMuted() {
    return muted;
  }

  function getState() {
    return ctx ? ctx.state : 'uninitialized';
  }

  function playCoin() {
    tone(987.77, 0.08, 'square', 0.30, 0);
    tone(1318.51, 0.22, 'square', 0.30, 0.08);
  }

  function playRoundStart(_edition = '1980') {
    stopBgm();
    const c = ensureContext();
    if (!c || muted) return;
    const secPerBeat = 60 / 165;
    const t0 = c.currentTime + 0.02;

    for (const [bStart, bDur, midi] of START_LEAD) {
      scheduleOscAt(midiToFreq(midi - 12), t0 + bStart * secPerBeat, Math.max(0.03, bDur * secPerBeat * 0.92), 'square', 0.24, true);
    }
    for (const [bStart, bDur, midi] of START_HARM) {
      scheduleOscAt(midiToFreq(midi - 12), t0 + bStart * secPerBeat, Math.max(0.03, bDur * secPerBeat * 0.92), 'triangle', 0.20, true);
    }
    for (const [bStart, bDur, midi] of START_BASS) {
      scheduleOscAt(midiToFreq(midi), t0 + bStart * secPerBeat, Math.max(0.03, bDur * secPerBeat * 0.92), 'triangle', 0.32, true);
    }
  }

  function playFlag(index, isSpecial, isLucky) {
    if (isSpecial) {
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) =>
        tone(f, 0.08, 'square', 0.30, i * 0.05)
      );
      return;
    }
    if (isLucky) {
      [587.33, 739.99, 880.00, 1174.66].forEach((f, i) =>
        tone(f, 0.08, 'triangle', 0.34, i * 0.055)
      );
      return;
    }
    const base = 520 + (index % 10) * 55;
    tone(base, 0.06, 'square', 0.28, 0);
    tone(base * 1.25, 0.08, 'square', 0.28, 0.05);
  }

  function playSmoke() {
    noiseBurst(0.18, 0.32, 1600);
    tone(260, 0.11, 'triangle', 0.24, 0, 95);
  }

  function playEnemySpin() {
    tone(740, 0.07, 'square', 0.28, 0, 260);
    tone(620, 0.09, 'square', 0.28, 0.07, 190);
    tone(520, 0.11, 'square', 0.26, 0.15, 280);
  }

  function playLowFuelBeep() {
    tone(880, 0.05, 'square', 0.25, 0);
  }

  function playCrash() {
    stopBgm();
    noiseBurst(0.55, 0.38, 950);
    tone(190, 0.45, 'sawtooth', 0.30, 0, 48);
  }

  function playFuelTick(step) {
    tone(700 + (step % 12) * 40, 0.04, 'square', 0.25, 0);
  }

  function playRoundClear() {
    stopBgm();
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.50];
    notes.forEach((n, i) => tone(n, 0.12, 'square', 0.28, i * 0.09));
  }

  function playExtraLife() {
    [659.25, 783.99, 1046.50, 1318.51, 1567.98].forEach((f, i) =>
      tone(f, 0.10, 'square', 0.30, i * 0.07)
    );
  }

  function playGameOver() {
    stopBgm();
    [392.00, 349.23, 329.63, 261.63].forEach((f, i) =>
      tone(f, 0.24, 'triangle', 0.32, i * 0.22)
    );
  }

  function playSwitchClick() {
    tone(1200, 0.022, 'triangle', 0.26, 0, 400);
  }

  root.RallyXAudio = {
    ensureContext,
    startBgm,
    stopBgm,
    startEngine,
    stopEngine,
    setEngineLowFuel,
    setMuted,
    isMuted,
    getState,
    playCoin,
    playRoundStart,
    playFlag,
    playSmoke,
    playEnemySpin,
    playLowFuelBeep,
    playCrash,
    playFuelTick,
    playRoundClear,
    playExtraLife,
    playGameOver,
    playSwitchClick
  };
})(typeof window !== 'undefined' ? window : globalThis);
