const origin = document.currentScript.dataset.origin;
const $ = (id) => document.getElementById(id);

function setRow(id, text) {
  $(id + '-text').textContent = text;
  $(id).dataset.copy = text;
}

const form = $('form');
const seg = (s) => encodeURIComponent(s.replace(/_/g, '__').replace(/ /g, '_')).replace(/%2B/g, '+').replace(/%40/g, '@');

function buildBadge() {
  const f = new FormData(form);
  const label = String(f.get('label') || '').trim();
  const message = String(f.get('message') || '').trim() || 'badge';
  const color = String(f.get('color') || '').trim().replace(/^#/, '');
  const icon = String(f.get('icon') || '').trim();
  const query = new URLSearchParams();
  if (f.get('style') === 'button') query.set('style', 'button');
  if (icon) query.set('icon', icon);
  let path = '/badge/' + (label ? seg(label) + '/' : '') + seg(message);
  if (color) {
    if (label) path += '/' + encodeURIComponent(color);
    else query.set('color', color);
  }
  const q = query.toString();
  const url = path + (q ? '?' + q : '');
  const themed = (t) => url + (q ? '&' : '?') + 'theme=' + t;
  const alt = label ? label + ' ' + message : message;
  $('preview-dark').src = themed('dark');
  $('preview-light').src = themed('light');
  setRow('badge-md', '![' + alt + '](' + origin + url + ')');
  setRow('badge-html', '<picture><source media="(prefers-color-scheme: dark)" srcset="' + origin + themed('dark') + '"><img src="' + origin + themed('light') + '" alt="' + alt.replace(/"/g, '&quot;') + '"></picture>');
}

let timer;
form.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(buildBadge, 150);
});
form.addEventListener('submit', (event) => event.preventDefault());
document.querySelectorAll('[data-color]').forEach((button) =>
  button.addEventListener('click', () => {
    form.color.value = button.dataset.color;
    buildBadge();
  }),
);
buildBadge();

const ib = $('ib');
const list = $('ib-list');
const picker = $('picker');
const iconButtons = () => document.querySelectorAll('#icon-groups [data-id]');
const known = new Set([...iconButtons()].map((button) => button.dataset.id));
const picked = (new URLSearchParams(location.search).get('i') || '').split(',').map((s) => s.trim().toLowerCase()).filter((id) => known.has(id));
const themeOf = () => document.querySelector('input[name="ib-theme"]:checked').value;
const perLine = () => Math.min(50, Math.max(1, parseInt($('ib-perline').value, 10) || 15));
const chipClass =
  'inline-flex items-center gap-[0.4rem] rounded-[0.7rem] border border-input bg-muted py-1 pr-1 pl-[0.3rem] cursor-grab select-none transition hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand [&.dragging]:opacity-45 [&.dragging]:border-dashed';
const removeClass = 'grid size-6 place-items-center rounded-[0.45rem] text-base leading-none text-muted-fg cursor-pointer hover:bg-accent hover:text-fg';
let gridTheme = 'dark';

function chip(id, i, theme) {
  return (
    '<li draggable="true" tabindex="0" data-id="' + id + '" aria-label="' + id + ', position ' + (i + 1) + '" class="' + chipClass + '">' +
    '<img src="/icons?i=' + id + '&theme=' + theme + '" alt="" width="28" height="28">' +
    '<span class="font-mono text-[0.8125rem]">' + id + '</span>' +
    '<button type="button" data-remove class="' + removeClass + '" aria-label="Remove ' + id + '">&times;</button></li>'
  );
}

function renderPick(keepList) {
  const theme = themeOf();
  const tileTheme = theme === 'auto' ? 'dark' : theme;
  if (tileTheme !== gridTheme) {
    gridTheme = tileTheme;
    iconButtons().forEach((button) => {
      button.querySelector('img').src = '/icons?i=' + button.dataset.id + '&theme=' + tileTheme;
    });
  }
  iconButtons().forEach((button) => {
    const at = picked.indexOf(button.dataset.id);
    button.setAttribute('aria-pressed', at >= 0 ? 'true' : 'false');
    if (at >= 0) button.dataset.order = String(at + 1);
    else delete button.dataset.order;
  });
  if (!keepList) list.innerHTML = picked.map((id, i) => chip(id, i, tileTheme)).join('');
  $('pick-count').textContent = String(picked.length);
  history.replaceState(null, '', location.pathname + (picked.length ? '?i=' + picked.join(',') : '') + location.hash);
  ib.toggleAttribute('data-empty', !picked.length);
  picker.toggleAttribute('data-empty', !picked.length);
  if (!picked.length) return;

  const line = perLine();
  const base = '/icons?i=' + picked.join(',') + (line !== 15 ? '&perline=' + line : '');
  const themed = (t) => base + (t === 'dark' ? '' : '&theme=' + t);
  const alt = picked.join(', ');
  $('ib-stage').dataset.theme = theme;
  $('ib-dark').src = themed(tileTheme);
  $('ib-light').src = themed('light');
  const html =
    theme === 'auto'
      ? '<picture><source media="(prefers-color-scheme: dark)" srcset="' + origin + themed('dark') + '"><img src="' + origin + themed('light') + '" alt="' + alt + '" height="40"></picture>'
      : '<img src="' + origin + themed(theme) + '" alt="' + alt + '" height="40">';
  $('ib-html-label').textContent = theme === 'auto' ? 'HTML with light and dark' : 'HTML';
  setRow('row-html', html);
  setRow('row-md', '![' + alt + '](' + origin + themed(tileTheme) + ')');
  setRow('row-link', origin + '/?i=' + picked.join(',') + '#icons');
  $('pick-copy').dataset.copy = html;
  $('pick-img').src = '/icons?i=' + picked.join(',') + '&perline=50' + (tileTheme === 'dark' ? '' : '&theme=' + tileTheme);
}

$('icon-groups').addEventListener('click', (event) => {
  const button = event.target.closest('[data-id]');
  if (!button) return;
  const at = picked.indexOf(button.dataset.id);
  if (at >= 0) picked.splice(at, 1);
  else picked.push(button.dataset.id);
  renderPick();
});
$('ib-clear').addEventListener('click', () => {
  picked.length = 0;
  renderPick();
});
document.querySelectorAll('[data-preset]').forEach((button) =>
  button.addEventListener('click', () => {
    picked.splice(0, picked.length, ...button.dataset.preset.split(','));
    renderPick();
  }),
);
$('ib-theme').addEventListener('change', () => renderPick());
$('ib-perline').addEventListener('input', () => renderPick());

list.addEventListener('click', (event) => {
  const remove = event.target.closest('[data-remove]');
  if (!remove) return;
  picked.splice(picked.indexOf(remove.closest('li').dataset.id), 1);
  renderPick();
});

function move(id, to) {
  const from = picked.indexOf(id);
  if (from < 0 || to < 0 || to >= picked.length || to === from) return false;
  picked.splice(to, 0, picked.splice(from, 1)[0]);
  renderPick();
  return true;
}

list.addEventListener('keydown', (event) => {
  const li = event.target.closest('li[data-id]');
  if (!li || event.target !== li) return;
  const id = li.dataset.id;
  const at = picked.indexOf(id);
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    if (move(id, at + (event.key === 'ArrowLeft' ? -1 : 1))) list.querySelector('li[data-id="' + id + '"]').focus();
  } else if (event.key === 'Delete' || event.key === 'Backspace') {
    event.preventDefault();
    picked.splice(at, 1);
    renderPick();
    const next = list.children[Math.min(at, list.children.length - 1)];
    if (next) next.focus();
  }
});

let dragging = null;
list.addEventListener('dragstart', (event) => {
  const li = event.target.closest('li[data-id]');
  if (!li) return;
  dragging = li.dataset.id;
  li.classList.add('dragging');
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', dragging);
});
list.addEventListener('dragover', (event) => {
  if (!dragging) return;
  event.preventDefault();
  const li = event.target.closest('li[data-id]');
  if (!li || li.dataset.id === dragging) return;
  const box = li.getBoundingClientRect();
  const target = picked.indexOf(li.dataset.id);
  const from = picked.indexOf(dragging);
  let to = event.clientX > box.left + box.width / 2 ? target + 1 : target;
  if (from < to) to--;
  if (to === from) return;
  // Move the node itself: re-rendering would detach the dragged element and its dragend would never arrive.
  picked.splice(to, 0, picked.splice(from, 1)[0]);
  const nodes = new Map([...list.children].map((node) => [node.dataset.id, node]));
  picked.forEach((id, i) => {
    const node = nodes.get(id);
    node.setAttribute('aria-label', id + ', position ' + (i + 1));
    list.appendChild(node);
  });
  renderPick(true);
});
list.addEventListener('drop', (event) => event.preventDefault());
list.addEventListener('dragend', () => {
  dragging = null;
  list.querySelectorAll('.dragging').forEach((li) => li.classList.remove('dragging'));
});
new IntersectionObserver(([entry]) => picker.classList.toggle('near', entry.isIntersecting)).observe(ib);
renderPick();

const search = $('icon-search');
search.addEventListener('input', () => {
  const terms = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  document.querySelectorAll('[data-group]').forEach((group) => {
    const groupName = group.querySelector('h3').textContent.toLowerCase();
    let visible = 0;
    group.querySelectorAll('li[data-search]').forEach((li) => {
      const match = terms.every((term) => (li.dataset.search + ' ' + groupName).includes(term));
      li.hidden = !match;
      if (match) visible++;
    });
    group.hidden = visible === 0;
    group.querySelector('h3 span').textContent = String(visible);
    shown += visible;
  });
  $('icon-empty').hidden = shown > 0;
});
document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.target.closest('input, textarea')) return;
  event.preventDefault();
  search.focus();
  search.scrollIntoView({ block: 'center', behavior: 'smooth' });
});

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.setAttribute('data-done', '');
    setTimeout(() => button.removeAttribute('data-done'), 1200);
  } catch {}
});
