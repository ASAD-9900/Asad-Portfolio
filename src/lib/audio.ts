export type SoundCue = 'click' | 'hover' | 'open' | 'close' | 'filter' | 'gravity';

export class SoundEngine {
 ctx: AudioContext | null = null;
 master: GainNode | null = null;
 music: GainNode | null = null;
 private lowPass: BiquadFilterNode | null = null;
 nodes: OscillatorNode[] = [];
 enabled = false;
 private pending: Promise<boolean> | null = null;
 private lastHover = -Infinity;

 toggle(): Promise<boolean> {
  if (this.pending) return this.pending;
  const operation = this.setEnabled(!this.enabled);
  this.pending = operation;
  void operation.finally(() => { this.pending = null; }).catch(() => {});
  return operation;
 }
 private async setEnabled(enabled: boolean) {
  if (!enabled) {
   this.enabled = false;
   if (this.ctx && this.master) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, .025);
   return false;
  }
  if (!this.ctx) {
   this.ctx = new AudioContext();
   this.master = this.ctx.createGain();
   this.master.gain.value = 0;
   this.master.connect(this.ctx.destination);
   this.music = this.ctx.createGain();
   this.music.gain.value = 0;
   this.lowPass = this.ctx.createBiquadFilter();
   this.lowPass.type = 'lowpass';
   this.lowPass.frequency.value = 20000;
   this.music.connect(this.lowPass);
   this.lowPass.connect(this.master);
   [110,164.81,220,277.18].forEach((frequency,index) => {
    const oscillator = this.ctx!.createOscillator(), gain = this.ctx!.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = frequency; gain.gain.value = .025;
    oscillator.connect(gain); gain.connect(this.music!); oscillator.start();
    const modulation = this.ctx!.createOscillator(), amount = this.ctx!.createGain();
    modulation.frequency.value = .08 + index * .03; amount.gain.value = .012;
    modulation.connect(amount); amount.connect(gain.gain); modulation.start();
    this.nodes.push(oscillator,modulation);
   });
  }
  await this.ctx.resume();
  this.master!.gain.setTargetAtTime(.7,this.ctx.currentTime,.015);
  this.music!.gain.setTargetAtTime(1,this.ctx.currentTime,.8);
  this.enabled = true;
  this.cue('click');
  return true;
 }
 cue(kind: SoundCue = 'click') {
  if (!this.enabled || !this.ctx || !this.master || this.ctx.state !== 'running') return;
  const t = this.ctx.currentTime;
  if (kind === 'hover' && t - this.lastHover < .09) return;
  if (kind === 'hover') this.lastHover = t;
  const oscillator = this.ctx.createOscillator(), gain = this.ctx.createGain();
  const duration = kind === 'hover' ? .035 : kind === 'gravity' ? .45 : kind === 'filter' ? .22 : kind === 'open' ? .16 : .065;
  const start = kind === 'open' ? 220 : kind === 'close' ? 560 : kind === 'gravity' ? 85 : kind === 'filter' ? 440 : 950;
  const end = kind === 'open' ? 650 : kind === 'gravity' ? 250 : kind === 'filter' ? 660 : 260;
  oscillator.type = kind === 'filter' ? 'triangle' : 'sine';
  oscillator.frequency.setValueAtTime(start,t);
  oscillator.frequency.exponentialRampToValueAtTime(end,t + duration);
  gain.gain.setValueAtTime(0,t);
  gain.gain.linearRampToValueAtTime(kind === 'hover' ? .025 : kind === 'gravity' ? .08 : .12,t + .003);
  gain.gain.exponentialRampToValueAtTime(.0001,t + duration);
  oscillator.connect(gain); gain.connect(this.master); oscillator.start(t); oscillator.stop(t + duration + .01);
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
 }
 setProjectOpen(open: boolean) {
  if (!this.ctx || !this.lowPass) return;
  this.lowPass.frequency.setTargetAtTime(open ? 500 : 20000, this.ctx.currentTime, .16);
  this.cue(open ? 'open' : 'close');
 }
 suspend() { if (this.ctx?.state === 'running') void this.ctx.suspend(); }
 resume() { if (this.enabled && this.ctx?.state === 'suspended') void this.ctx.resume().catch(() => {}); }
 dispose() { this.nodes.forEach(node => node.stop()); this.nodes = []; if(this.ctx) void this.ctx.close(); this.enabled = false; }
}
