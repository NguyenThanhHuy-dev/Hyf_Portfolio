// The header takes the color of whatever sits right under it.
const header = document.querySelector('.top');
function tone() {
  const under = document.elementFromPoint(innerWidth / 4, header.getBoundingClientRect().bottom + 1);
  // Between two panels: keep the color, so it does not flash white.
  if (!under || under.classList.contains('panels')) return;
  header.dataset.tone = under.closest('[data-tone]')?.dataset.tone ?? 'white';
}
addEventListener('scroll', tone, { passive: true });
addEventListener('resize', tone);
tone();

// The back to top button shows once the opening is out of view.
const toTop = document.querySelector('.to-top');
new IntersectionObserver(([entry]) => toTop.classList.toggle('away', entry.isIntersecting)).observe(document.querySelector('.opening'));

// The strip moves by itself. It stops under the mouse, a finger or keyboard focus, and can still be scrolled by hand.
const SPEED = 40; // px per second
const strip = document.querySelector('.strip');
const items = [...strip.children];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const holds = new Set();
let position = 0;
let last = 0;
let frame = 0;
let release = 0;

function addCopies() {
  for (const item of [...items, ...items]) {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelector('a').tabIndex = -1;
    strip.append(copy);
  }
}

function move(now) {
  const loop = strip.children[items.length].offsetLeft - items[0].offsetLeft;
  if (Math.abs(strip.scrollLeft - position) > 2) position = strip.scrollLeft; // moved by hand
  position += (SPEED * Math.min(now - last, 100)) / 1000;
  // Jump back one set only from the third set, where both sides look the same.
  if (position >= loop * 2) position -= loop;
  strip.scrollLeft = position;
  last = now;
  frame = requestAnimationFrame(move);
}

function hold(reason, on) {
  if (on) holds.add(reason);
  else holds.delete(reason);
  cancelAnimationFrame(frame);
  if (holds.size) return;
  if (strip.children.length === items.length) addCopies();
  last = performance.now();
  frame = requestAnimationFrame(move);
}

strip.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold('mouse', true));
strip.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hold('mouse', false));
strip.addEventListener('focusin', (e) => hold('focus', e.target.matches(':focus-visible')));
strip.addEventListener('focusout', () => hold('focus', false));
strip.addEventListener('touchstart', () => {
  clearTimeout(release);
  hold('touch', true);
}, { passive: true });
for (const end of ['touchend', 'touchcancel']) {
  strip.addEventListener(end, () => {
    release = setTimeout(hold, 1500, 'touch', false); // let the swipe settle first
  });
}
calm.addEventListener('change', () => hold('calm', calm.matches));
if (calm.matches) holds.add('calm');
new IntersectionObserver(([entry]) => hold('away', !entry.isIntersecting)).observe(strip);
