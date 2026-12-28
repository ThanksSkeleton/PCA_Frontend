(() => {
  const viewer = document.getElementById('ai-sheet-view');
  const fallback = document.getElementById('ai-sheet-fallback');
  const artworks = viewer.closest('.artworks');
  const profile = document.getElementById('character-profile');
  const hero = profile.querySelector('#hero');
  const quirks = profile.querySelector('#quirks');
  const playbook = profile.querySelector('#playbook-row');
  const associated = profile.querySelector('#associated');
  const relatedHeading = associated.querySelector('h2');
  const quotes = profile.querySelector('#quotes');
  const labels = {
    front: 'Front', side: 'Side', back: 'Back', head: 'Head',
    detail_1: 'Detail 1', detail_2: 'Detail 2', detail_3: 'Detail 3',
  };

  function resetSheet() {
    if (profile.parentElement !== artworks.parentElement) {
      artworks.after(profile);
      hero.after(quirks);
      if (quotes) associated.before(quotes);
      relatedHeading.textContent = 'Associated Characters';
    }
    viewer.replaceChildren();
    viewer.hidden = true;
    fallback.hidden = false;
  }

  function cropFigure(student, sheet, key) {
    const [x, y, width, height] = sheet.crops[key].rect;
    const label = labels[key];
    const figure = document.createElement('figure');
    figure.className = 'artwork';
    const scroller = document.createElement('div');
    scroller.className = 'sheet-scroll';
    scroller.tabIndex = 0;
    scroller.setAttribute('aria-label', label + ' crop at native size');
    const open = document.createElement('a');
    open.href = sheet.source;
    open.target = '_blank';
    open.rel = 'noopener';
    open.dataset.nativeSize = '';
    const image = document.createElement('img');
    image.alt = student.hero + ' · ' + label;
    image.style.width = width + 'px';
    image.style.height = height + 'px';
    image.style.objectFit = 'none';
    image.style.objectPosition = `-${x}px -${y}px`;
    image.addEventListener('error', () => {
      if (viewer.contains(image)) resetSheet();
    }, {once: true});
    image.src = sheet.source;
    open.append(image);
    scroller.append(open);
    figure.append(scroller);
    return figure;
  }

  function turnaround(student, sheet) {
    const carousel = document.createElement('section');
    carousel.className = 'sheet-turnaround';
    carousel.setAttribute('aria-label', 'Turnaround views');
    carousel.setAttribute('aria-roledescription', 'carousel');

    const controls = document.createElement('div');
    controls.className = 'sheet-carousel-controls';
    const previous = document.createElement('button');
    previous.type = 'button';
    previous.setAttribute('aria-label', 'Previous turnaround view');
    previous.textContent = '‹';
    const current = document.createElement('span');
    current.setAttribute('aria-live', 'polite');
    const positionIndicator = document.createElement('span');
    positionIndicator.setAttribute('aria-hidden', 'true');
    current.className = 'sheet-carousel-status';
    const next = document.createElement('button');
    next.type = 'button';
    next.setAttribute('aria-label', 'Next turnaround view');
    next.textContent = '›';
    controls.append(previous, positionIndicator, next, current);

    const keys = ['front', 'side', 'back'];
    const slides = keys.map(key => cropFigure(student, sheet, key));
    let active = 0;
    function show(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, position) => { slide.hidden = position !== active; });
      positionIndicator.textContent = (active + 1) + ' / ' + slides.length;
      current.textContent = labels[keys[active]] + ' view';
    }
    previous.addEventListener('click', () => show(active - 1));
    next.addEventListener('click', () => show(active + 1));
    controls.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    });
    show(0);
    carousel.append(...slides, controls);
    return carousel;
  }

  window.showAiSheet = student => {
    resetSheet();
    const hasSheet = student.ai_portrait && typeof student.justification !== 'string';
    if (!hasSheet) return;
    if (!Object.hasOwn(window.aiSheets, student.slug)) return;
    const sheet = window.aiSheets[student.slug];

    const layout = document.createElement('div');
    layout.className = 'sheet-character-grid';
    const head = cropFigure(student, sheet, 'head');
    const details = document.createElement('section');
    details.className = 'sheet-details';
    details.setAttribute('aria-label', 'Artwork details');
    details.append(...['detail_1', 'detail_2', 'detail_3'].map(key => cropFigure(student, sheet, key)));
    playbook.after(quirks);
    relatedHeading.textContent = 'Linked Characters';
    if (quotes) artworks.after(quotes);
    layout.append(head, profile, turnaround(student, sheet), details);

    viewer.append(layout);
    // Only older sheets with measured swatches have palette data.
    if (sheet.palette?.length) {
      const heading = document.createElement('h2');
      heading.textContent = 'Artwork palette';
      const palette = document.createElement('ul');
      palette.className = 'sheet-palette';
      for (const {label, hex, oklch} of sheet.palette) {
        const item = document.createElement('li');
        const chip = document.createElement('span');
        chip.className = 'sheet-chip';
        chip.style.backgroundColor = hex;
        chip.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        const notation = document.createElement('code');
        notation.textContent = 'oklch(' + oklch.lightness + ' ' + oklch.chroma + ' ' +
          (oklch.hue_degrees ?? 'none') + ')';
        if (label) {
          const name = document.createElement('strong');
          name.textContent = label;
          text.append(name, document.createElement('br'));
        }
        text.append(hex, document.createElement('br'), notation);
        item.append(chip, text);
        palette.append(item);
      }
      viewer.append(heading, palette);
    }
    fallback.hidden = true;
    viewer.hidden = false;
  };
})();
