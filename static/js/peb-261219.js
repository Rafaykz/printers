(() => {
  'use strict';
  function init() {
    const top = document.getElementById('peb-top');
    if (!top) return;
    // Keep the quick fixes unobstructed. The header offers the same callback form.
    const root = top.closest('[data-peb-theme]');
    if (root && 'IntersectionObserver' in window) {
      const boundary = new IntersectionObserver(([entry]) => {
        root.classList.toggle('peb-scrolled', !entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
      });
      boundary.observe(top);
    } else if (root) {
      root.classList.add('peb-scrolled');
    }
    const byId = id => document.getElementById('peb-' + id);
    const dialog = byId('dialog');
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.querySelector('.peb-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right ||
            event.clientY < r.top || event.clientY > r.bottom) dialog.close();
      });
      top.querySelectorAll('a[data-peb-fix]').forEach(link => {
        link.addEventListener('click', event => {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
              event.metaKey || event.shiftKey || event.altKey) return;
          const icon = link.querySelector('.peb-icon').cloneNode(true);
          icon.setAttribute('aria-hidden', 'true');
          dialog.querySelector('.peb-dicon').replaceChildren(icon);
          byId('dialog-title').textContent = link.querySelector('.peb-name').textContent.trim();
          dialog.querySelector('.peb-tip').textContent = link.dataset.pebFix;
          dialog.querySelector('.peb-open-guide').href = link.href;
          dialog.showModal();
          event.preventDefault();
        });
      });
    }

    const form = byId('search'), input = byId('q'), results = byId('results');
    const heading = byId('result-heading'), count = byId('count'), items = byId('items');
    const expand = byId('expand'), official = byId('official');
    const mobile = window.matchMedia('(max-width: 600px)');
    const fullHint = input.placeholder;
    const setHint = () => { input.placeholder = mobile.matches ? 'Model, error or issue' : fullHint; };
    setHint();
    if (mobile.addEventListener) mobile.addEventListener('change', setHint);

    const brand = top.dataset.brand;
    const ignored = new Set([brand, 'the','my','on','is','an','a','to','for','i','do','how',
      'with','and','of','in','can','please','printer','printers','help','customer','support',
      'service','guide','guides','fix','model','number','problem','issue']);
    function words(text) {
      return text.toLowerCase().replace(/[’']/g, '')
        .replace(/\bwi[\s-]?fi\b|\bwireless\b/g, 'wifi')
        .replace(/\b(?:hp\s+)?(desk|office|laser)\s+jet\b/g, '$1jet')
        .replace(/\b(hl|mfc|dcp|et|wf|ts|tr|xp|e|b|g)[ -]+(?=[a-z]?\d)/g, '$1')
        .replace(/\b(?:wont|cannot|cant|doesnt|isnt)\b/g, 'not')
        .replace(/\b(?:printing|prints)\b/g, 'print')
        .replace(/\b(?:scanner|scanning|scans)\b/g, 'scan')
        .replace(/\b(?:jamming|jammed|jams)\b/g, 'jam')
        .replace(/\b(?:drivers|pages|codes|errors|cartridges)\b/g, w => w.slice(0,-1))
        .match(/[a-z0-9]+/g) || [];
    }
    function guides() {
      const found = new Map();
      const scopes = '.pm-card, .pm-directory, .pm-more';
      document.querySelectorAll(scopes).forEach(scope => {
        const links = scope.matches('a[href]') ? [scope] : scope.querySelectorAll('a[href]');
        for (const a of links) {
          const path = new URL(a.href).searchParams.get('topic');
          if (!path || !path.startsWith('guides--')) continue;
          const title = (a.querySelector('h3,h2,strong') || a).textContent.trim();
          if (!title) continue;
          const desc = a.querySelector('p')?.textContent.trim() || '';
          if (found.has(path) && !desc) continue;
          found.set(path, {href:a.href, title, desc, keys:words(title + ' ' + path.slice(8)),
            details:words(desc), branded:path.startsWith('/guides/' + brand + '-')});
        }
      });
      return [...found.values()];
    }
    function score(guide, terms) {
      let points = 0;
      for (const term of terms) {
        const code = /\d/.test(term);
        if (guide.keys.includes(term)) points += code ? 120 : 12;
        else if (guide.details.includes(term)) points += code ? 70 : 4;
        else if (code && term.length >= 4 && guide.keys.some(w => w.includes(term))) points += 45;
        else if (!code && term.length >= 4 && guide.keys.some(w => w.startsWith(term))) points += 6;
        else if (code) return 0;
      }
      return points ? points + Number(guide.branded) : 0;
    }
    let matches = [];
    function append(start, end) {
      const fragment = document.createDocumentFragment();
      for (const guide of matches.slice(start,end)) {
        const li = document.createElement('li'), a = document.createElement('a');
        const title = document.createElement('strong');
        a.href = guide.href;
        title.textContent = guide.title;
        a.append(title);
        if (guide.desc) {
          const description = document.createElement('span');
          description.textContent = guide.desc;
          a.append(description);
        }
        li.append(a);
        fragment.append(li);
      }
      items.append(fragment);
      expand.hidden = items.children.length >= matches.length;
    }
    function search() {
      const query = input.value.trim();
      if (!query) { reset(); return; }
      const tokens = words(query);
      const contact = tokens.some(w => /^(official|contact|customer|service|support|warranty|helpline|call|telephone)$/.test(w))
        || /\bphone\s+number\b/i.test(query);
      const terms = [...new Set(tokens.filter(w => !ignored.has(w)))];
      const broad = !terms.length && tokens.some(w => [brand,'printer','printers','support','help','guides'].includes(w));
      matches = guides().map(g => ({...g, rank:broad ? Number(g.branded) : score(g, terms)}))
        .filter(g => g.rank > 0).sort((a,b) => b.rank - a.rank);
      items.replaceChildren();
      append(0,8);
      heading.textContent = matches.length ? 'Guides for “' + query + '”' : 'No matching guides';
      count.textContent = matches.length ? matches.length + (matches.length === 1 ? ' guide' : ' guides')
        : 'Try a shorter model name, an error code or a symptom.';
      official.hidden = !(contact || !matches.length);
      results.hidden = false;
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:"start"});
    }
    function reset() {
      input.value = '';
      results.hidden = true;
      items.replaceChildren();
      matches = [];
      input.focus();
    }
    form.addEventListener('submit', event => { event.preventDefault(); search(); });
    top.querySelectorAll('[data-peb-model]').forEach(button => {
      button.addEventListener('click', event => {
        event.preventDefault();
        input.value = button.dataset.pebModel;
        search();
      });
    });
    expand.addEventListener('click', () => {
      const first = items.children.length;
      append(first, matches.length);
      items.children[first]?.querySelector('a').focus();
    });
    byId('clear').addEventListener('click', reset);
    input.addEventListener('input', () => { if (!input.value.trim()) results.hidden = true; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
