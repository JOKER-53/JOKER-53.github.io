'use strict';
const menu = document.querySelector('.menu-button');
const navigation = document.getElementById('navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = 'Menu';
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
document.getElementById('year').textContent = new Date().getFullYear();
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('on');
  toastTimer = setTimeout(() => toast.classList.remove('on'), 3000);
}
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      showToast('Copied to clipboard');
    } catch {
      showToast('Could not copy. Select the text to copy it manually.');
    }
  });
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const button = contactForm.querySelector('[type="submit"]');
    const status = document.getElementById('form-status');
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = 'Sending your message';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Message not accepted');
      contactForm.reset();
      status.textContent = 'Your message was accepted. Thank you for getting in touch.';
    } catch {
      status.replaceChildren(document.createTextNode('Your message could not be sent. Your text is still here. '));
      const email = document.createElement('a');
      email.href = 'mailto:kadhiravanegk@gmail.com';
      email.textContent = 'Send an email directly';
      status.append(email);
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.textContent = 'Send message';
      status.focus();
    }
  });
}
