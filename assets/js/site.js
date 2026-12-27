const root = document.documentElement;
const themeKey = root.dataset.themeKey || 'theme';
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const toggle = document.querySelector('.theme-toggle');

function currentTheme() {
  return root.dataset.theme || (themeKey === 'shell-theme' || systemTheme.matches ? 'dark' : 'light');
}

function updateTheme() {
  const dark = currentTheme() === 'dark';
  root.style.colorScheme = currentTheme();
  toggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  toggle.setAttribute('aria-label', toggle.title);
  toggle.querySelector('.moon').style.display = dark ? 'none' : 'block';
  toggle.querySelector('.sun').style.display = dark ? 'block' : 'none';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;
}

function setTheme(theme) {
  if (theme === 'auto') delete root.dataset.theme;
  else root.dataset.theme = theme;
  updateTheme();
  try {
    if (theme === 'auto') localStorage.removeItem(themeKey);
    else localStorage.setItem(themeKey, theme);
  } catch (error) {
    // The new theme still applies for this visit.
  }
}

if (toggle) {
  updateTheme();
  toggle.hidden = false;
  toggle.addEventListener('click', () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
  systemTheme.addEventListener('change', updateTheme);
}

const more = document.querySelector('.news-more');
if (more) {
  const list = document.getElementById('news-items');
  function expandNews(expanded) {
    list.classList.toggle('collapsed', !expanded);
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? 'Show fewer news items' : 'Show all ' + list.children.length + ' news items';
  }
  if (list.children.length > 6) {
    more.hidden = false;
    expandNews(false);
    more.addEventListener('click', () => expandNews(list.classList.contains('collapsed')));
  }
}

const nav = document.querySelector('.is-home .site-nav');
if (nav) {
  const links = Array.from(nav.querySelectorAll('a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  function updateFade() {
    nav.classList.toggle('at-end', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 1);
  }

  function highlightSection() {
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= nav.offsetHeight + 60) index = i;
    });
    if (scrollY + innerHeight >= root.scrollHeight - 2) {
      const target = sections.findIndex(section => '#' + section.id === location.hash);
      index = target >= 0 && sections[target].getBoundingClientRect().top >= 0 ? target : links.length - 1;
    }
    const active = links[index];
    if (active.hasAttribute('aria-current')) return;
    links.forEach(link => link.removeAttribute('aria-current'));
    active.setAttribute('aria-current', 'location');
    nav.scrollLeft = active.offsetLeft - nav.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }
  updateFade();
  highlightSection();
  nav.addEventListener('scroll', updateFade, { passive: true });
  addEventListener('resize', updateFade);
  addEventListener('hashchange', highlightSection);
  addEventListener('scroll', highlightSection, { passive: true });
  addEventListener('resize', highlightSection);
}
