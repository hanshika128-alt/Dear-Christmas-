export interface MusicTrack {
  id: string;
  title: string;
  bpm: number;
  notes: { freq: number; beats: number }[];
}

// Note frequencies in Hz
const N: Record<string, number> = {
  R: 0,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0,
};

export const CHRISTMAS_TRACKS: MusicTrack[] = [
  {
    id: 'silent-night',
    title: 'Silent Night (Music Box)',
    bpm: 84,
    notes: [
      { freq: N.G4, beats: 1.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.G4, beats: 1 }, { freq: N.E4, beats: 3 },
      { freq: N.G4, beats: 1.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.G4, beats: 1 }, { freq: N.E4, beats: 3 },
      { freq: N.D5, beats: 2 }, { freq: N.D5, beats: 1 }, { freq: N.B4, beats: 3 },
      { freq: N.C5, beats: 2 }, { freq: N.C5, beats: 1 }, { freq: N.G4, beats: 3 },
      { freq: N.A4, beats: 2 }, { freq: N.A4, beats: 1 }, { freq: N.C5, beats: 1.5 }, { freq: N.B4, beats: 0.5 }, { freq: N.A4, beats: 1 },
      { freq: N.G4, beats: 1.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.G4, beats: 1 }, { freq: N.E4, beats: 3 },
      { freq: N.D5, beats: 2 }, { freq: N.D5, beats: 1 }, { freq: N.F5, beats: 1.5 }, { freq: N.D5, beats: 0.5 }, { freq: N.B4, beats: 1 },
      { freq: N.C5, beats: 3 }, { freq: N.E5, beats: 3 },
      { freq: N.C5, beats: 1.5 }, { freq: N.G4, beats: 0.5 }, { freq: N.E4, beats: 1 },
      { freq: N.G4, beats: 1.5 }, { freq: N.F4, beats: 0.5 }, { freq: N.D4, beats: 1 }, { freq: N.C4, beats: 4 },
    ],
  },
  {
    id: 'merry-christmas',
    title: 'We Wish You a Merry Christmas',
    bpm: 112,
    notes: [
      { freq: N.D4, beats: 1 },
      { freq: N.G4, beats: 1 }, { freq: N.G4, beats: 0.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.G4, beats: 0.5 }, { freq: N.Fs4, beats: 0.5 },
      { freq: N.E4, beats: 1 }, { freq: N.E4, beats: 1 }, { freq: N.E4, beats: 1 },
      { freq: N.A4, beats: 1 }, { freq: N.A4, beats: 0.5 }, { freq: N.B4, beats: 0.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.G4, beats: 0.5 },
      { freq: N.Fs4, beats: 1 }, { freq: N.D4, beats: 1 }, { freq: N.D4, beats: 1 },
      { freq: N.B4, beats: 1 }, { freq: N.B4, beats: 0.5 }, { freq: N.C5, beats: 0.5 }, { freq: N.B4, beats: 0.5 }, { freq: N.A4, beats: 0.5 },
      { freq: N.G4, beats: 1 }, { freq: N.E4, beats: 1 }, { freq: N.D4, beats: 0.5 }, { freq: N.D4, beats: 0.5 },
      { freq: N.E4, beats: 1 }, { freq: N.A4, beats: 1 }, { freq: N.Fs4, beats: 1 }, { freq: N.G4, beats: 2.5 },
    ],
  },
  {
    id: 'o-christmas-tree',
    title: 'O Christmas Tree',
    bpm: 96,
    notes: [
      { freq: N.C4, beats: 1 },
      { freq: N.F4, beats: 1.5 }, { freq: N.F4, beats: 0.5 }, { freq: N.F4, beats: 1 }, { freq: N.G4, beats: 1 },
      { freq: N.A4, beats: 1.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.A4, beats: 1.5 }, { freq: N.A4, beats: 0.5 },
      { freq: N.G4, beats: 0.5 }, { freq: N.A4, beats: 0.5 }, { freq: N.Bb4, beats: 1 }, { freq: N.E4, beats: 1 }, { freq: N.G4, beats: 1 },
      { freq: N.F4, beats: 2.5 },
    ],
  },
];

class ChristmasMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private trackIndex = 0;
  private noteIndex = 0;
  private volume = 0.28;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private playCelestaNote(freq: number, durationSec: number) {
    if (!this.ctx || !this.masterGain || freq <= 0) return;

    const now = this.ctx.currentTime;

    // Primary warm bell tone
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    // Soft celesta octave shimmer
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(durationSec, 0.9));

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.32, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec + 0.65);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(filter);
    filter.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    const stopTime = now + durationSec + 0.7;
    osc1.stop(stopTime);
    osc2.stop(stopTime);
  }

  private scheduleNext = () => {
    if (!this.isPlaying) return;
    const track = CHRISTMAS_TRACKS[this.trackIndex];
    const note = track.notes[this.noteIndex];
    const beatSec = 60 / track.bpm;
    const durationSec = note.beats * beatSec;

    this.playCelestaNote(note.freq, durationSec);

    this.noteIndex = (this.noteIndex + 1) % track.notes.length;
    this.timerId = window.setTimeout(this.scheduleNext, durationSec * 1000);
  };

  public start(trackIndex?: number) {
    if (typeof trackIndex === 'number') {
      this.trackIndex = trackIndex % CHRISTMAS_TRACKS.length;
      this.noteIndex = 0;
    }
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public setTrack(index: number) {
    const wasPlaying = this.isPlaying;
    this.pause();
    this.trackIndex = index % CHRISTMAS_TRACKS.length;
    this.noteIndex = 0;
    if (wasPlaying) {
      this.start(this.trackIndex);
    }
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getPlaying() {
    return this.isPlaying;
  }
}

export const musicEngine = new ChristmasMusicEngine();
