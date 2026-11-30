class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled() {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.07,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public click() {
    this.playTone(540, 0.05, 'triangle', 0.045);
  }

  public toggle(on: boolean) {
    this.playTone(on ? 680 : 420, 0.07, 'sine', 0.05);
  }

  public success() {
    this.playTone(523.25, 0.12, 'triangle', 0.06, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.06, 0.08);
    this.playTone(783.99, 0.22, 'triangle', 0.07, 0.16);
  }

  public error() {
    this.playTone(210, 0.16, 'sawtooth', 0.045, 0);
    this.playTone(170, 0.2, 'sawtooth', 0.04, 0.1);
  }

  public victory() {
    this.playTone(523.25, 0.12, 'triangle', 0.06, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.06, 0.09);
    this.playTone(783.99, 0.12, 'triangle', 0.06, 0.18);
    this.playTone(1046.5, 0.35, 'triangle', 0.08, 0.27);
  }
}

export const sound = new SoundEngine();
