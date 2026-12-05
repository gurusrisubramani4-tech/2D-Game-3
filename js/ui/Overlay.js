export class Overlay {
  constructor() {
    this.root = document.querySelector('#overlay');
    this.title = document.querySelector('#overlayTitle');
    this.eyebrow = document.querySelector('#overlayEyebrow');
    this.text = document.querySelector('#overlayText');
    this.button = document.querySelector('#startBtn');

    this.button.addEventListener('click', () => {
      document.dispatchEvent(new Event('cyber:start'));
    });
  }

  show(eyebrow, title, message, label, action = null) {
    this.eyebrow.textContent = eyebrow;
    this.title.textContent = title;
    this.text.textContent = message;
    this.button.textContent = label;

    this.button.onclick = action || (() => {
      document.dispatchEvent(new Event('cyber:start'));
    });

    this.root.classList.remove('hidden');
  }

  hide() {
    this.root.classList.add('hidden');
  }
}