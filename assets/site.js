(() => {
  'use strict';
  const one = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  function dialog(title) {
    const box = document.createElement('dialog');
    box.className = 'pe-dialog';
    const heading = document.createElement('h2');
    heading.textContent = title;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn-close';
    close.setAttribute('aria-label', 'Close');
    close.onclick = () => box.close();
    box.append(close, heading);
    box.setAttribute('aria-label', title);
    box.addEventListener('close', () => box.remove());
    box.addEventListener('click', event => { if (event.target === box) box.close(); });
    document.body.append(box);
    box.showModal();
    return box;
  }
  function addLink(parent, text, href, cls) {
    const a = document.createElement('a');
    a.className = cls;
    a.textContent = text;
    a.href = href;
    parent.append(a);
    return a;
  }
  function contact(form) {
    const review = form?.id === 'pe-review-step';
    const box = dialog(review ? 'Send your PrintEmini review' : 'Contact PrintEmini');
    const lines = [];
    const rating = review && one('input[name="rating"]:checked');
    if (rating) lines.push('Rating: ' + rating.value + ' out of 5');
    if (form) {
      for (const control of form.querySelectorAll('input, select, textarea')) {
        if (!control.value || ['hidden','submit','checkbox'].includes(control.type)) continue;
        const label = control.labels?.[0]?.firstChild?.textContent.trim() || control.placeholder || control.name;
        lines.push(label + ': ' + control.value);
      }
    }
    const p = document.createElement('p');
    p.textContent = review ? 'Open the draft in your email app to send your review to PrintEmini.' : 'Send your request to support@printemini.com through your email app, or call our team.';
    box.append(p);
    addLink(box, 'Open email draft', 'mailto:support@printemini.com?subject=' + encodeURIComponent(review ? 'PrintEmini customer review' : 'Printer support request') + '&body=' + encodeURIComponent(lines.join('\n')), 'btn btn-primary me-2');
    addLink(box, '+1 (804) 656-5569', 'tel:+18046565569', 'btn btn-outline-primary');
  }
  document.addEventListener('submit', event => {
    const form = event.target;
    if (form.querySelector('input[type=tel],input[type=email]') || form.matches('.pe-assist-fields')) {
      event.preventDefault();
      contact(form);
    }
  }, true);
  document.addEventListener('click', event => {
    const button = event.target.closest('button,a');
    if (!button || button.type === 'submit' && button.form) return;
    if (button.matches('[data-testid="mobile-menu-btn"],[data-testid="header-nav-brands"]')) {
      const nav = one('header nav');
      if (!nav) return;
      const box = dialog(button.dataset.testid === 'mobile-menu-btn' ? 'Menu' : 'Printer brands');
      const list = document.createElement('nav');
      list.className = 'list-group';
      box.append(list);
      const items = button.dataset.testid === 'mobile-menu-btn' ? all('a', nav) : all('a', button.parentElement);
      for (const a of items) addLink(list, a.textContent.trim(), a.getAttribute('href'), 'list-group-item list-group-item-action');
      return;
    }
    if (button.matches('.pmh-search')) { location.href = 'guides.html'; return; }
    if (button.matches('[data-pe-pop="cta"],.pe-guide-callback-btn,.peb-call,[data-testid="chat-toggle-btn"],[aria-label*="callback" i],button[data-peb-callback]') || /request (a|my)( free)? call\s?back/i.test(button.textContent)) {
      event.preventDefault();
      contact();
    }
  });
  all('[data-pmdh-brand]').forEach(button => button.addEventListener('click', () => {
    const card = one('#pmdh-current');
    if (!card) return;
    const brand = button.dataset.pmdhName;
    one('img', card).src = button.dataset.pmdhPhoto;
    one('img', card).alt = button.dataset.pmdhAlt;
    one('a', card).href = 'drivers.html#models-' + button.dataset.pmdhBrand;
    one('a', card).setAttribute('aria-label', 'Browse ' + brand + ' printer driver downloads');
    one('.pmdh-badge', card).textContent = brand;
    one('.pmdh-open', card).textContent = 'Browse ' + brand + ' drivers →';
    all('[data-pmdh-brand]').forEach(other => other.setAttribute('aria-pressed', String(button === other)));
  }));
  all('button.pe-p-more').forEach(button => {
    const hidden = all('[data-pe-hidden=true]', button.parentElement);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      hidden.forEach(item => item.dataset.peHidden = String(!open));
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Show fewer guides' : 'Show more guides';
    });
  });
  const carousel = one('.pm-printer-show');
  if (carousel) {
    const photos = all('img', carousel), dots = all('.pm-show-dots button', carousel);
    const toggle = one('.pm-show-toggle', carousel);
    let index = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(next) {
      index = next;
      photos.forEach((img,i) => {
        img.dataset.active = String(i === next);
        img.setAttribute('aria-hidden', String(i !== next));
        dots[i]?.setAttribute('aria-pressed', String(i === next));
      });
      const label = one('.pm-show-label', carousel);
      if (label && dots[next]) label.textContent = dots[next].ariaLabel.replace(/^Show | photo$/g, '');
    }
    dots.forEach((button,i) => button.onclick = () => show(i));
    function updateToggle() {
      toggle.textContent = playing ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', toggle.textContent + ' slideshow');
    }
    if (toggle) { toggle.onclick = () => { playing = !playing; updateToggle(); }; updateToggle(); }
    show(0);
    setInterval(() => { if (playing && !document.hidden) show((index + 1) % photos.length); }, 5500);
  }
})();
