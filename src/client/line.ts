/** Переключение станций: сигнал переезжает к выбранной платформе. */
export function initLine(): void {
  const line = document.querySelector<HTMLElement>('[data-line]');
  const track = line?.querySelector<HTMLElement>('.line__track');
  if (!line || !track) return;
  const stations = line.querySelectorAll<HTMLButtonElement>('[data-station]');
  const readouts = line.querySelectorAll<HTMLElement>('[data-readout]');

  stations.forEach((station) => station.addEventListener('click', () => {
    const index = station.dataset.station!;
    track.style.setProperty('--pos', index);
    stations.forEach((s) => s.setAttribute('aria-pressed', String(s === station)));
    readouts.forEach((r) => r.toggleAttribute('data-off', r.dataset.readout !== index));
  }));
}
