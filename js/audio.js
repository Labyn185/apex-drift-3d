class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.engineOsc = null;
    this.engineSubOsc = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.screechGain = null;
    this.screechFilter = null;
    this.sirenOsc = null;
    this.sirenGain = null;
    this.initialized = false;
    this.ukVoice = null;
    this.currentAudio = null;
    this._loadVoices();
  }

  _loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      this.ukVoice =
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('uk')) ||
        voices.find((v) => v.name && /ukrain|ostap|polina|lesya/i.test(v.name)) ||
        null;
    };
    pick();
    window.speechSynthesis.onvoiceschanged = pick;
  }

  init() {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();

      // Dual-oscillator rich car engine (sawtooth + sub-octave triangle + harmonic rumble + dynamic lowpass)
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;

      this.engineSubOsc = this.ctx.createOscillator();
      this.engineSubOsc.type = 'triangle';
      this.engineSubOsc.frequency.value = 27.5;

      this.engineHarmOsc = this.ctx.createOscillator();
      this.engineHarmOsc.type = 'sine';
      this.engineHarmOsc.frequency.value = 82.5;

      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 220;
      this.engineFilter.Q.value = 2.2;

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;

      this.engineOsc.connect(this.engineFilter);
      this.engineSubOsc.connect(this.engineFilter);
      this.engineHarmOsc.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.engineOsc.start();
      this.engineSubOsc.start();
      this.engineHarmOsc.start();

      // Police siren oscillator (quiet unless in pursuit)
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenOsc.type = 'triangle';
      this.sirenOsc.frequency.value = 680;
      this.sirenGain = this.ctx.createGain();
      this.sirenGain.gain.value = 0;
      this.sirenOsc.connect(this.sirenGain);
      this.sirenGain.connect(this.ctx.destination);
      this.sirenOsc.start();

      // Tire screech white noise
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.value = 1150;
      this.screechFilter.Q.value = 4.5;

      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.value = 0;

      noise.connect(this.screechFilter);
      this.screechFilter.connect(this.screechGain);
      this.screechGain.connect(this.ctx.destination);
      noise.start();

      this.initialized = true;
    } catch {
      // Ignore if audio context is blocked
    }
  }

  resume() {
    if (!this.initialized) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val && this.initialized) {
      this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      this.screechGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      if (this.sirenGain) this.sirenGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    }
  }

  update(speedRatio, isDrifting, driftIntensity, isNitro, active, sirenProximity = 0) {
    if (!this.initialized || !this.enabled || !active) {
      if (this.initialized) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
        this.screechGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
        if (this.sirenGain) this.sirenGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
      }
      return;
    }

    const now = this.ctx.currentTime;
    const baseFreq = 46 + speedRatio * 145 + (isNitro ? 38 : 0);
    this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.05);
    this.engineSubOsc.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.05);
    if (this.engineHarmOsc) this.engineHarmOsc.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.05);
    this.engineFilter.frequency.setTargetAtTime(190 + speedRatio * 680 + (isNitro ? 240 : 0), now, 0.06);
    this.engineGain.gain.setTargetAtTime(0.038 + speedRatio * 0.052, now, 0.06);

    const targetScreech = isDrifting ? Math.min(0.085, driftIntensity * 0.075) : 0;
    this.screechGain.gain.setTargetAtTime(targetScreech, now, 0.05);
    this.screechFilter.frequency.setTargetAtTime(920 + speedRatio * 480, now, 0.08);

    if (this.sirenGain && this.sirenOsc) {
      if (sirenProximity > 0.02) {
        const wail = 760 + Math.sin(now * 5.2) * 190;
        this.sirenOsc.frequency.setTargetAtTime(wail, now, 0.03);
        this.sirenGain.gain.setTargetAtTime(0.032 * sirenProximity, now, 0.08);
      } else {
        this.sirenGain.gain.setTargetAtTime(0, now, 0.08);
      }
    }
  }

  playCrashThud() {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.16);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  playBankChime() {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  playBlinkerClick(high = true) {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(high ? 650 : 480, now);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  playInstructorChime() {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const freqs = [587.33, 783.99];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.06, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.18);
    });
  }

  playWashSound() {
    this.resume();
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Filtered water spray hiss + bubbly chime
    const bufLen = Math.floor(this.ctx.sampleRate * 0.9);
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) ch[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.65);
    filter.Q.value = 1.8;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.86);
    setTimeout(() => this.playBankChime(), 360);
  }

  playHornBeep(duration = 0.24) {
    this.resume();
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    for (const freq of [392, 493.88]) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }
  }

  playScrapeSound() {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.11);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  playBackfirePop() {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.08);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playShiftBlowOff() {
    if (!this.initialized || !this.enabled) return;
    const now = this.ctx.currentTime;
    const bufLen = Math.floor(this.ctx.sampleRate * 0.18);
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) ch[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3600, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.16);
    filter.Q.value = 3.2;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.18);
  }

  speak(text, cooldownMs = 3600) {
    if (!this.enabled) return;
    const now = Date.now();
    if (this._lastSpeakTime && now - this._lastSpeakTime < cooldownMs) return;
    this._lastSpeakTime = now;

    this.playInstructorChime();

    // Refresh voice list if needed
    if (!this.ukVoice && 'speechSynthesis' in window) {
      const voices = window.speechSynthesis.getVoices() || [];
      this.ukVoice =
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('uk')) ||
        voices.find((v) => v.name && /ukrain|ostap|polina|lesya/i.test(v.name)) ||
        null;
    }

    if (this.ukVoice && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.voice = this.ukVoice;
        utter.lang = 'uk-UA';
        utter.rate = 1.0;
        utter.pitch = 1.0;
        window.speechSynthesis.speak(utter);
        return;
      } catch {
        // Fallback below
      }
    }

    // Real Ukrainian TTS via local /tts proxy (no Referer block, never falls back to Russian system voice)
    try {
      if (this.currentAudio) {
        this.currentAudio.pause();
        this.currentAudio = null;
      }
      const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      const url = isLocal
        ? `/tts?q=${encodeURIComponent(text)}`
        : `https://translate.google.com/translate_tts?ie=UTF-8&tl=uk&client=tw-ob&q=${encodeURIComponent(text)}`;
      const audio = new Audio(url);
      audio.volume = 0.95;
      this.currentAudio = audio;
      audio.play().catch(() => {});
    } catch {
      // Ignore
    }
  }
}

window.soundEngine = new SoundEngine();
