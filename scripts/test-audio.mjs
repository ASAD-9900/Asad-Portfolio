import assert from 'node:assert/strict';
import { SoundEngine } from '../src/lib/audio.ts';
const contexts=[];
class Parameter {value=0; calls=[];setTargetAtTime(...args){this.calls.push(args)}setValueAtTime(...args){this.calls.push(args)}linearRampToValueAtTime(...args){this.calls.push(args)}exponentialRampToValueAtTime(...args){this.calls.push(args)}}
class Gain {gain=new Parameter();connect(){}disconnect(){}}
class Oscillator {frequency=new Parameter();connect(){}disconnect(){}start(){}stop(){}}
class Context {state='suspended';currentTime=0;destination={};oscillators=[];constructor(){contexts.push(this)}createGain(){return new Gain()}createOscillator(){const oscillator=new Oscillator();this.oscillators.push(oscillator);return oscillator}async resume(){this.state='running'}async suspend(){this.state='suspended'}async close(){this.state='closed'}}
globalThis.AudioContext=Context;
const engine=new SoundEngine();
engine.cue('click');assert.equal(contexts.length,0,'Muted clicks must not create an AudioContext');
await Promise.all([engine.toggle(),engine.toggle()]);assert.equal(contexts.length,1,'Concurrent enable clicks must share one context');
const context=contexts[0];assert.equal(context.oscillators.length,9,'Four pad voices and modulators plus one enable click');
engine.cue('click');assert.equal(context.oscillators.length,10,'Enabled clicks schedule one cue');
const click=context.oscillators.at(-1);assert.equal(click.frequency.calls[0][0],950);assert.equal(click.frequency.calls[1][0],260);
engine.cue('hover');engine.cue('hover');assert.equal(context.oscillators.length,11,'Repeated hover cues are throttled');
engine.suspend();engine.cue('click');assert.equal(context.oscillators.length,11,'Suspended audio must not queue stale clicks');
engine.resume();assert.equal(context.state,'running');
await engine.toggle();const mutedCount=context.oscillators.length;engine.cue('open');assert.equal(context.oscillators.length,mutedCount,'Muted state suppresses project cues');
await engine.toggle();assert.equal(contexts.length,1,'Re-enabling must reuse the same music instance');engine.dispose();assert.equal(context.state,'closed');
console.log('Audio checks passed: opt-in playback, concurrent unlock, click scheduling, hover throttle, visibility suspension, mute, reuse, cleanup.');
