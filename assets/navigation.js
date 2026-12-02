const nav = document.querySelector('nav');
const toggles = nav.querySelectorAll('button[aria-controls]');

function setOpen(toggle, open) {
  toggle.setAttribute('aria-expanded', String(open));
  document.getElementById(toggle.getAttribute('aria-controls')).hidden = !open;
}

document.addEventListener('click', event => {
  const clicked = event.target.closest('button[aria-controls]');
  for (const toggle of toggles) {
    setOpen(toggle, clicked === toggle && toggle.getAttribute('aria-expanded') === 'false');
  }
});

nav.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const open = nav.querySelector('[aria-expanded="true"]');
  if (open) {
    setOpen(open, false);
    open.focus();
  }
});

nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) {
    for (const toggle of toggles) setOpen(toggle, false);
  }
});
