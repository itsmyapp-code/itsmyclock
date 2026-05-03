class RetroAlarm {
  private audioCtx: AudioContext | null = null;
  private isPlaying = false;
  private intervalId: NodeJS.Timeout | null = null;

  start() {
    if (this.isPlaying) return;
    
    try {
      this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
    } catch (e) {
      console.warn("Web Audio API not supported", e);
      return;
    }

    this.isPlaying = true;
    let step = 0;
    
    this.intervalId = setInterval(() => {
      if (!this.audioCtx || !this.isPlaying) return;
      
      // Pattern: Beep-Beep-Beep-Beep [pause]
      if ([0, 2, 4, 6].includes(step)) {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        
        // Square wave for that harsh digital alarm sound
        osc.type = 'square';
        osc.frequency.setValueAtTime(1200, this.audioCtx.currentTime); // High pitch 1200Hz
        
        // Attack/Release envelope to avoid popping
        gain.gain.setValueAtTime(0, this.audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, this.audioCtx.currentTime + 0.01);
        gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime + 0.08);
        gain.gain.linearRampToValueAtTime(0, this.audioCtx.currentTime + 0.1);
        
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        
        osc.start(this.audioCtx.currentTime);
        osc.stop(this.audioCtx.currentTime + 0.1);
      }
      
      // 12 steps = 4 beeps (each takes 2 steps) + a pause of 4 steps
      step = (step + 1) % 12; 
    }, 100); // 100ms per step
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
  }
}

export const alarm = new RetroAlarm();
