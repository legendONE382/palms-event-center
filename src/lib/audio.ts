/**
 * Pure Web Audio API ambient courtyard atmosphere.
 * Starts strictly muted and initializes only when the visitor explicitly toggles sound on.
 * Warm Fmaj9 harmonic pad gently sculpted by a breathing low-pass filter and page scroll depth.
 */

class CourtyardAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private active = false;
  private baseCutoff = 420;

  isOn() {
    return this.active;
  }

  private boot() {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.0001;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = this.baseCutoff;
    filter.Q.value = 1.2;

    // Gentle LFO breathing on the filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.085;
    lfoGain.gain.value = 130;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Lush soft voicing: F2, C3, E3, G3, A3
    const freqs = [87.31, 130.81, 164.81, 196.0, 220.0];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = (idx - 2) * 3.8;
      gain.gain.value = idx === 0 ? 0.16 : 0.055;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
    });

    filter.connect(master);
    master.connect(ctx.destination);

    this.ctx = ctx;
    this.master = master;
    this.filter = filter;
    return true;
  }

  async toggle(): Promise<boolean> {
    if (!this.ctx && !this.boot()) return false;
    if (!this.ctx || !this.master) return false;

    if (this.ctx.state === "suspended") {
      await this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    if (this.active) {
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.35);
      this.active = false;
    } else {
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.16, now, 0.65);
      this.active = true;
    }
    return this.active;
  }

  /** Modulate warmth subtly with normalized page scroll (0..1). */
  setScroll(progress: number) {
    if (!this.active || !this.ctx || !this.filter) return;
    const clamped = Math.max(0, Math.min(1, progress));
    const cutoff = 320 + Math.sin(clamped * Math.PI) * 360;
    this.baseCutoff = cutoff;
    this.filter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.25);
  }
}

export const courtyardAudio = new CourtyardAudio();
