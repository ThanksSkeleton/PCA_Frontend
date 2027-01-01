const students = window.students;
const list = document.getElementById('students');
const base = document.querySelector('base').href;
const mode = document.body.dataset.mode;
const gm = mode === 'gm';
const prefix = document.body.dataset.prefix;
const placeholder = 'portraits/placeholder.svg';
const lightbox = document.getElementById('artwork-lightbox');

document.querySelector('.artworks').addEventListener('click', event => {
  const link = event.target.closest('.artwork a[href]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  lightbox.classList.toggle('native-sheet-image', link.hasAttribute('data-native-size'));
  // Keep the sprite's native box and offset when opening a view.
  lightbox.querySelector('img').replaceWith(link.querySelector('img').cloneNode());
  lightbox.showModal();
});

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

function artwork(student, artworkMode) {
  if (artworkMode === 'ai') {
    const sheet = window.aiSheets?.[student.slug];
    if (sheet) return sheet.source;
    return student.ai_portrait ? 'ai_portraits/' + student.ai_portrait : placeholder;
  }
  return student.portrait ? 'portraits/' + student.portrait : placeholder;
}

function displayArtwork(student, artworkMode, id) {
  const image = document.getElementById(id);
  const link = document.getElementById(id + '-link');
  const fallback = new URL(placeholder, base).href;
  const src = new URL(artwork(student, artworkMode), base).href;
  image.alt = student.hero + (artworkMode === 'ai' ? ' AI reference sheet' : ' portrait');
  image.onerror = () => {
    if (image.src !== fallback) {
      image.src = fallback;
      link.href = fallback;
    }
  };
  image.src = src;
  link.href = src;
  return image;
}

function displayVisualAids(student) {
  const gallery = document.getElementById('visual-aids');
  const portrait = document.querySelector('.original-portrait');
  portrait.hidden = !student.portrait && Boolean(student.visual_aids?.length);
  gallery.replaceChildren();
  for (const aid of student.visual_aids || []) {
    if (!portrait.hidden || gallery.childElementCount) {
      const separator = document.createElement('span');
      separator.className = 'artwork-plus';
      separator.setAttribute('aria-hidden', 'true');
      separator.textContent = '+';
      gallery.append(separator);
    }
    const figure = document.createElement('figure');
    figure.className = 'artwork';
    const link = document.createElement('a');
    link.href = new URL('portraits/references/' + encodeURIComponent(aid.file), base).href;
    link.target = '_blank';
    link.rel = 'noopener';
    const image = document.createElement('img');
    image.alt = aid.alt;
    image.src = link.href;
    link.append(image);
    figure.append(link);
    gallery.append(figure);
  }
  return portrait.hidden ? gallery.querySelector('img') : null;
}
const radios = [];
const bySlug = new Map(students.map(student => [student.slug, student]));
const byPath = new Map(students.map(student => [galleryUrl(student).pathname, student]));

function galleryUrl(student) {
  return new URL(prefix + student.folder + '/' + student.slug + '.html', base);
}

function select(student) {
  history.pushState(null, '', galleryUrl(student));
  show(student);
}

function updateMetadata(student, portrait) {
  const restricted = typeof student.justification === 'string';
  const gallery = !gm && !byPath.has(location.pathname);
  const name = student.hero || student.playbook;
  document.title = gallery ? 'Prime City Academy' : name + ' | Prime City Academy';
  const details = [
    [student.real, student.playbook].filter(Boolean).join(' · '),
    student.power && `Quirks: ${student.power}`,
    gm && student.worst && student.best && `${student.worst} → ${student.best}`,
  ].filter(Boolean).join('\n');
  const description = gallery ? 'Browse Prime City Academy.' :
    restricted ? student.justification : details || name;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[property="og:url"]').content = new URL(location.pathname, base).href;
  document.querySelector('meta[name="twitter:card"]').content = restricted ? 'summary' : 'summary_large_image';
  for (const [property, value] of [['og:image', portrait?.src], ['og:image:alt', portrait?.alt]]) {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (restricted) {
      tag?.remove();
    } else {
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.append(tag);
      }
      tag.content = value;
    }
  }
}

function show(student) {
  const restricted = typeof student.justification === 'string';
  const justification = document.getElementById('justification');
  document.getElementById('character-details').hidden = restricted;
  justification.hidden = !restricted;
  justification.textContent = restricted ? student.justification : '';
  radios[students.indexOf(student)].checked = true;
  if (restricted) {
    window.showAiSheet?.(student);
    updateMetadata(student);
    return;
  }
  const portrait = displayArtwork(student, mode === 'ai' ? 'ai' : 'original', 'portrait');
  const reference = mode !== 'ai' && displayVisualAids(student);
  if (gm) displayArtwork(student, 'ai', 'ai-portrait');
  window.showAiSheet?.(student);
  const hero = document.getElementById('hero');
  hero.textContent = student.hero;
  if (student.alternate) {
    const alternate = document.createElement('i');
    alternate.textContent = student.alternate;
    hero.append(' [', alternate, ']');
  }
  const quirks = document.getElementById('quirks');
  quirks.replaceChildren();
  for (const quirk of student.quirks || []) {
    const line = document.createElement('p');
    const name = document.createElement('b');
    name.textContent = quirk.name + ':';
    line.append(name, ' ' + (quirk.description || ''));
    quirks.append(line);
  }
  document.getElementById('real-name').textContent = student.real || '';
  document.getElementById('real-name-row').hidden = !student.real;
  const height = document.getElementById('height-row');
  const inches = student.height_in;
  height.hidden = !inches;
  height.textContent = inches
    ? `Height: ${Math.floor(inches / 12)}′${inches % 12}″ (${Math.round(inches * 2.54)} cm)`
    : '';
  document.getElementById('playbook').textContent = student.playbook || '';
  document.getElementById('playbook-row').hidden = !student.playbook;
  const associated = document.getElementById('associated');
  const associatedLinks = document.getElementById('associated-links');
  associatedLinks.replaceChildren();
  const related = (student.associated || []).map(slug => bySlug.get(slug)).filter(Boolean);
  associated.hidden = related.length === 0;
  for (const character of related) {
    const link = document.createElement('a');
    link.href = galleryUrl(character).href;
    link.textContent = character.hero;
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(character);
    });
    associatedLinks.append(link, document.createElement('br'));
  }
  if (gm) {
    document.getElementById('worst').textContent = student.worst || '';
    document.getElementById('best').textContent = student.best || '';
    document.getElementById('quotes').hidden = !(student.worst && student.best);
  }

  updateMetadata(student, reference || portrait);
}

const folderLabels = {
  students: 'Students',
  banned: 'Banned Playbooks',
  npcs: 'Other NPCs',
};
const tierLabels = {
  3: 'Solid as PC -OR- NPC',
  2: 'Ok as PC',
  1: 'Difficult as PC',
};
let currentFolder;
let currentRating;
let currentSubsection;
students.forEach((student, index) => {
  if (student.folder !== currentFolder) {
    const heading = document.createElement('h2');
    heading.textContent = folderLabels[student.folder];
    if (student.folder === 'banned') heading.className = 'restricted';
    list.append(heading);
    currentFolder = student.folder;
    currentRating = undefined;
    currentSubsection = undefined;
  }
  if (student.folder === 'students' && student.rating !== currentRating) {
    const heading = document.createElement('h3');
    heading.className = 'tier-heading';
    heading.textContent = tierLabels[student.rating];
    list.append(heading);
    currentRating = student.rating;
  }
  if (student.subsection && student.subsection !== currentSubsection) {
    const heading = document.createElement('h3');
    heading.className = 'tier-heading';
    heading.textContent = student.subsection;
    list.append(heading);
  }
  currentSubsection = student.subsection;
  const label = document.createElement('label');
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'student';
  radio.value = String(index);
  radio.addEventListener('change', () => select(student));
  radios.push(radio);

  const name = document.createElement('b');
  name.textContent = student.hero || student.playbook;
  const playbook = document.createElement('i');
  playbook.textContent = student.playbook;

  label.append(radio, ' - ', name);
  if (student.justification) label.className = 'restricted';
  else if (student.playbook) label.append(' - ', playbook);
  list.append(label, document.createElement('br'));
});

function studentFromUrl() {
  const current = byPath.get(location.pathname);
  if (current) return current;

  // Upgrade links shared before NPCs and banned playbooks had their own folders.
  const legacy = bySlug.get(location.pathname.match(/\/students\/([^/]+)\.html$/)?.[1]);
  if (!legacy) return students[0];
  const url = galleryUrl(legacy);
  url.search = location.search;
  url.hash = location.hash;
  history.replaceState(null, '', url);
  return legacy;
}

window.addEventListener('popstate', () => show(studentFromUrl()));
show(studentFromUrl());
