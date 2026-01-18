export class InputHandler {
  constructor() {
    this.possibleKeys = ['ArrowUp', 'ArrowDown', 'w', 's'];
    this.keys = [];
    window.addEventListener('keydown', (event) => {
      if (this.possibleKeys.includes(event.key) && !this.keys.includes(event.key)) {
        this.keys.push(event.key);
      }
    });

    window.addEventListener('keyup', (event) => {
      if (this.possibleKeys.includes(event.key) && this.keys.includes(event.key)) {
        this.keys = this.keys.filter(key => key !== event.key);
      }
    });
  }
}
