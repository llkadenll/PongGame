export class SoundManager {
  constructor() {
    this.sounds = {
      hit: new Audio('assets/sounds/hit.mp3'),
      score: new Audio('assets/sounds/score.mp3')
    };
  }

  play(soundName) {
    const sound = this.sounds[soundName];
    if (!sound) return;
    
    sound.currentTime = 0;
    sound.play().catch(e => console.warn('Sound play failed:', e));
  }
}
