// Reuse the two short samples. Start playback directly in the user gesture
// so the first power-on works even with browser autoplay restrictions.
const select = new Audio('/select.wav');
const toggle = new Audio('/toggle.wav');
select.volume = .38;
toggle.volume = .32;
select.preservesPitch = toggle.preservesPitch = false;

function play(sound: HTMLAudioElement, rate: number) {
  sound.currentTime = 0;
  sound.playbackRate = rate;
  void sound.play().catch(() => {
    // Playback may be blocked by the device or interrupted by a faster input.
  });
}

export function playHudClick(pitchOffset = 0) {
  play(select, 1 + Math.max(-2, Math.min(2, pitchOffset)) * .1);
}

export function playSwitch(on: boolean) {
  play(toggle, on ? 1.15 : .84);
}
