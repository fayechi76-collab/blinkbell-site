export function mountHero(): void {
  const stage = document.querySelector('#stage');
  if (!(stage instanceof HTMLElement)) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = document.querySelector('#motion-toggle');

  const setPaused = (paused: boolean): void => {
    stage.classList.toggle('is-paused', paused);
    if (motion instanceof HTMLButtonElement) {
      motion.classList.toggle('is-paused', paused);
      motion.setAttribute('aria-pressed', String(paused));
    }
  };
  setPaused(reduce);

  if (motion instanceof HTMLButtonElement) {
    motion.addEventListener('click', () => {
      setPaused(!stage.classList.contains('is-paused'));
    });
  }

  document.querySelector('#blink-once')?.addEventListener('click', () => {
    stage.classList.remove('blink-once');
    void stage.offsetWidth;
    stage.classList.add('blink-once');
    window.setTimeout(() => stage.classList.remove('blink-once'), 700);
  });

  document.querySelector('#play-blur')?.addEventListener('click', () => {
    const note = document.querySelector('#note');
    if (!(note instanceof HTMLElement)) return;
    note.classList.add('is-blur');
    window.setTimeout(() => note.classList.remove('is-blur'), 1400);
  });

  const animals = document.querySelector('#animal-switch');
  if (animals instanceof HTMLButtonElement) {
    animals.addEventListener('click', () => {
      const on = !stage.classList.contains('is-animals');
      stage.classList.toggle('is-animals', on);
      animals.classList.toggle('is-on', on);
      animals.setAttribute('aria-checked', String(on));
    });
  }
}
