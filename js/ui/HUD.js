export class HUD {
  setLevel(name, index) {
    document.querySelector('#levelLabel').textContent =
      `0${index + 1} / 02`;

    document.querySelector('#stageName').textContent = name;
  }

  setTip(title, text) {
    document.querySelector('#tipTitle').textContent = title;
    document.querySelector('#tipText').textContent = text;
  }

  setObjective(text) {
    document.querySelector('#objective').textContent = text;
  }

  update(state) {
    document.querySelector('#score').textContent =
      String(state.score).padStart(4, '0');

    const minutes = Math.floor(state.seconds / 60);
    const seconds = state.seconds % 60;

    document.querySelector('#timer').textContent =
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    document.querySelector('#dataStatus').textContent =
      state.dataCollected ? '1 / 1' : '0 / 1';

    const alert = document.querySelector('#alertStatus');
    alert.textContent = state.alert;
    alert.className = state.alert === 'HIGH' ? 'pink' : 'green';

    document.querySelector('#progressBar').style.width =
      state.dataCollected ? '100%' : '0%';

    const system = document.querySelector('#systemState');

    if (state.ended) {
      system.textContent = 'MISSION ENDED';
      system.style.color = '#ff386b';
    } else if (state.started) {
      system.textContent = 'SYSTEM ACTIVE';
      system.style.color = '#6dff9a';
    } else {
      system.textContent = 'SYSTEM ONLINE';
      system.style.color = '#00f5ff';
    }
  }
}