class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.engineOsc = null;
    this.engineGain = null;
    this.screechGain = null;
    this.screechFilter = null;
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

      // Engine oscillator
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;

      const engineFilter = this.ctx.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.frequency.value = 280;

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;

      this.engineOsc.connect(engineFilter);
      engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.engineOsc.start();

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
    }
  }

  update(speedRatio, isDrifting, driftIntensity, isNitro, active) {
    if (!this.initialized || !this.enabled || !active) {
      if (this.initialized) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
        this.screechGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
      }
      return;
    }

    const now = this.ctx.currentTime;
    const baseFreq = 52 + speedRatio * 135 + (isNitro ? 45 : 0);
    this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.06);
    this.engineGain.gain.setTargetAtTime(0.045 + speedRatio * 0.05, now, 0.06);

    const targetScreech = isDrifting ? Math.min(0.09, driftIntensity * 0.08) : 0;
    this.screechGain.gain.setTargetAtTime(targetScreech, now, 0.05);
    this.screechFilter.frequency.setTargetAtTime(950 + speedRatio * 450, now, 0.08);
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
