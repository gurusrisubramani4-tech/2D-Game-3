export class InputController {
  constructor(onMove) {
    const keys = {
      ArrowUp: [0, -1],
      w: [0, -1],
      ArrowDown: [0, 1],
      s: [0, 1],
      ArrowLeft: [-1, 0],
      a: [-1, 0],
      ArrowRight: [1, 0],
      d: [1, 0]
    };

    document.addEventListener('keydown', event => {
      const key = event.key.length === 1
        ? event.key.toLowerCase()
        : event.key;

      if (keys[key]) {
        event.preventDefault();
        onMove({
          x: keys[key][0],
          y: keys[key][1]
        });
      }
    });

    document.querySelectorAll('[data-dir]').forEach(button => {
      button.addEventListener('click', () => {
        const directions = {
          up: [0, -1],
          down: [0, 1],
          left: [-1, 0],
          right: [1, 0]
        };

        const value = directions[button.dataset.dir];

        onMove({ x: value[0], y: value[1] });
      });
    });
  }
}