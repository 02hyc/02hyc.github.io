// Commands only read the public sections embedded in this page.
const screenLog = document.getElementById('log');
const terminal = document.querySelector('main');
const input = document.getElementById('line');
const commands = [];
let cursor = 0;
let draft = '';
const files = {
  'about.md': 'bio',
  'journey.md': 'journey',
  'news.md': 'news',
  'papers.md': 'papers',
  'blog.md': 'blog',
  'education.md': 'education',
  'contact.md': 'contact'
};
const sections = Object.values(files);
const home = document.querySelector('.web').href;
const welcome = document.getElementById('welcome');
const help = [
  'bio, research, journey, news, papers, blog, education, contact',
  'ls, tree          list the homepage files',
  'cat <file>        read a file, e.g. cat about.md',
  'grep <text>       search the homepage',
  'whoami, neofetch  show profile details',
  'theme light|dark|auto',
  'history           show past commands',
  'clear             clear the screen',
  'web, exit         back to the academic homepage'
].join('\n');
const completions = [...sections, 'research', 'help', 'ls', 'tree', 'cat', 'grep',
  'whoami', 'neofetch', 'theme', 'history', 'clear', 'web', 'exit'];

function printLine(text, className = '') {
  const line = document.createElement('p');
  line.className = className;
  line.textContent = text;
  screenLog.append(line);
}

function printSection(name) {
  const section = document.getElementById(name).content.cloneNode(true);
  section.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  section.querySelectorAll('a[href^="#"]').forEach(link => {
    link.href = home + link.hash;
  });
  screenLog.append(section);
}

function run(raw) {
  const value = raw.trim();
  if (!value) return;
  commands.push(value);
  cursor = commands.length;
  draft = '';
  input.value = '';
  printLine('yanchen@westlake:~$ ' + value, 'echo');
  const [name, ...args] = value.toLowerCase().split(/\s+/);
  const arg = args.join(' ');
  if (sections.includes(name)) {
    printSection(name);
  } else if (name === 'cat' && Object.hasOwn(files, arg)) {
    printSection(files[arg]);
  } else if (name === 'tree' || name === 'ls') {
    const names = Object.keys(files);
    const rows = names.map((file, i) => (i === names.length - 1 ? '└── ' : '├── ') + file);
    printLine(name === 'tree' ? ['~', ...rows].join('\n') : names.join('  '), 'listing');
  } else if (name === 'grep' && arg) {
    const matches = sections.filter(id => document.getElementById(id).content.textContent.toLowerCase().includes(arg));
    if (!matches.length) printLine('No matches.');
    matches.forEach(printSection);
  } else if (name === 'help') {
    printLine(help, 'listing');
  } else if (name === 'whoami') {
    printLine('Yanchen Huang · 黄琰琛');
  } else if (name === 'research') {
    printLine(document.getElementById('research').textContent);
  } else if (name === 'neofetch') {
    printLine([
      'yanchen@westlake',
      '────────────────',
      'Name      Yanchen Huang · 黄琰琛',
      'Role      ' + welcome.querySelector('.status').lastChild.textContent.trim(),
      'Research  ' + welcome.querySelector('#research strong').textContent,
      'Theme     ' + currentTheme()
    ].join('\n'), 'listing');
  } else if (name === 'theme' && ['dark', 'light', 'auto'].includes(arg)) {
    setTheme(arg);
  } else if (name === 'clear') {
    welcome.hidden = true;
    screenLog.replaceChildren();
  } else if (name === 'history') {
    printLine(commands.map((item, i) => (i + 1) + '  ' + item).join('\n'), 'listing');
  } else if (name === 'web' || name === 'exit') {
    location.assign(home);
    return;
  } else {
    printLine('Unknown command or argument. Type help for available commands.');
  }
  terminal.scrollTop = terminal.scrollHeight;
}

document.getElementById('login').textContent = 'Session started ' + new Date().toLocaleString('en-US');
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  run(input.value);
  input.focus();
});
document.querySelectorAll('[data-run]').forEach(button => {
  button.addEventListener('click', () => {
    run(button.dataset.run);
    if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
  });
});
input.addEventListener('keydown', event => {
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault();
    if (cursor === commands.length) draft = input.value;
    cursor = Math.max(0, Math.min(commands.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = commands[cursor] ?? draft;
  } else if (event.key === 'Tab' && input.value && !event.shiftKey) {
    const choices = input.value.startsWith('cat ') ? Object.keys(files).map(file => 'cat ' + file) : completions;
    const matches = choices.filter(choice => choice.startsWith(input.value));
    if (matches.length === 1 && matches[0] !== input.value) {
      event.preventDefault();
      input.value = matches[0];
    }
  } else if (event.key === 'l' && event.ctrlKey) {
    event.preventDefault();
    run('clear');
  }
});
if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
