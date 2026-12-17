(() => {
  const layout = document.getElementById('publications-layout');
  const panel = document.getElementById('publication-filter');
  const areaControls = document.getElementById('area-filter');
  const conferenceControls = document.getElementById('conference-filter');
  const empty = document.getElementById('publication-empty');
  const cards = Array.from(document.querySelectorAll('#publication-results .publication-card'));
  if (!cards.length) return;

  const areas = new Set();
  const tones = ['nlp', 'cv', 'ml', 'ubi'].map(tone => `venue-badge--${tone}`);
  const groups = new Map();

  for (const card of cards) {
    areas.add(card.dataset.researchArea);
    const { publicationGroup: name, publicationDate: date = '' } = card.dataset;
    if (!name) continue;

    if (!groups.has(name)) groups.set(name, { name, count: 0, latest: '' });
    const group = groups.get(name);
    const badge = card.querySelector('.venue-badge');
    group.count += 1;
    if (date > group.latest) group.latest = date;
    if (!group.tone && badge && name !== 'Others') {
      group.tone = tones.find(tone => badge.classList.contains(tone));
    }
  }

  const areaNames = Array.from(areas).filter(name => name !== 'Others').sort();
  if (areas.has('Others')) areaNames.push('Others');
  areaNames.forEach(name => addButton(areaControls, name));

  if (!groups.size) conferenceControls.parentElement.hidden = true;
  const options = Array.from(groups.values()).filter(group => group.name !== 'Others');
  options.sort((a, b) => b.count - a.count || b.latest.localeCompare(a.latest) || a.name.localeCompare(b.name, 'en'));
  if (groups.has('Others')) options.push(groups.get('Others'));

  const spareTones = tones.filter(tone => !options.some(group => group.tone === tone));
  options.forEach(({ name, tone }, index) => {
    const color = name === 'Others' ? null : tone || spareTones.shift() || tones[index % tones.length];
    addButton(conferenceControls, name, color);
  });

  const pressed = controls => controls.querySelector('[aria-pressed="true"]');

  function filterCards() {
    const area = pressed(areaControls)?.value;
    const conference = pressed(conferenceControls)?.value;
    for (const card of cards) {
      card.hidden = Boolean(
        (area && card.dataset.researchArea !== area) ||
        (conference && card.dataset.publicationGroup !== conference)
      );
    }
    empty.hidden = cards.some(card => !card.hidden);
  }

  function addButton(controls, name, tone) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = name;
    button.className = 'publication-filter__button';
    if (tone) button.classList.add(tone);
    button.setAttribute('aria-controls', 'publication-results');
    button.setAttribute('aria-pressed', 'false');
    button.textContent = name;

    const clear = document.createElement('span');
    clear.className = 'publication-filter__clear';
    clear.setAttribute('aria-hidden', 'true');
    clear.textContent = '×';
    button.append(clear);
    controls.append(button);

    button.addEventListener('click', () => {
      const previous = pressed(controls);
      if (previous) previous.setAttribute('aria-pressed', 'false');
      if (previous !== button) button.setAttribute('aria-pressed', 'true');
      filterCards();
    });
  }

  layout.classList.add('publications-layout--filter');
  panel.hidden = false;
})();
