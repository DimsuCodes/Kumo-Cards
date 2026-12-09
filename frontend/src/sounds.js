// Tiny sounds made by the browser itself (no sound files needed!).
// The Web Audio API makes a "beep" that slides up, like a cute "boop!".
let audio = null;

// a short, soft "tick" for clicking inputs and buttons
export function playClick() {
  if (!audio) audio = new AudioContext();
  const now = audio.currentTime;

  const tone = audio.createOscillator();
  const volume = audio.createGain();

  tone.type = 'triangle';
  tone.frequency.setValueAtTime(900, now);
  tone.frequency.exponentialRampToValueAtTime(600, now + 0.06); // tiny slide down

  volume.gain.setValueAtTime(0.12, now);                        // quiet
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.08);  // very short

  tone.connect(volume).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.08);
}

export function playBoop() {
  if (!audio) audio = new AudioContext(); // make the speaker only once
  const now = audio.currentTime;

  const tone = audio.createOscillator(); // makes the sound
  const volume = audio.createGain();     // controls how loud it is

  tone.type = 'sine';
  tone.frequency.setValueAtTime(500, now);                    // start low...
  tone.frequency.exponentialRampToValueAtTime(1100, now + 0.15); // ...slide up

  volume.gain.setValueAtTime(0.2, now);                       // soft volume
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.3); // fade out

  tone.connect(volume).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.3);
}
