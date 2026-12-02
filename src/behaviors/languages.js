(() => {
  const translations = window.MAHORAT_TRANSLATIONS || {};
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  let language = 'uz';
  try { language = localStorage.getItem('mahorat_language') || 'uz'; } catch {}
  if (!['uz', 'ru', 'en'].includes(language)) language = 'uz';
  const translate = value => translations[normalize(value)]?.[language] || value;
  const select = document.createElement('select');
  select.className = 'language-select';
  select.setAttribute('aria-label', 'Til / Язык / Language');
  for (const [value, label] of [['uz', 'UZ'], ['ru', 'RU'], ['en', 'EN']]) {
    select.add(new Option(label, value));
  }
  select.value = language;
  document.querySelector('.ong-amallar')?.prepend(select);

  function render() {
    observer.disconnect();
    document.documentElement.lang = language;
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script,style,noscript,svg,.language-select,[data-react-i18n]')) continue;
      const stored = originalText.get(node);
      const source = stored && node.textContent === stored.rendered ? stored.source : node.textContent;
      const rendered = language === 'uz' ? source : translate(source);
      if (rendered !== node.textContent) node.textContent = rendered;
      originalText.set(node, { source, rendered });
    }
    document.querySelectorAll('[aria-label],[placeholder],img[alt],meta[name="description"]').forEach(element => {
      if (element === select || element.closest("[data-react-i18n]")) return;
      const stored = originalAttributes.get(element) || {};
      for (const attribute of ['aria-label', 'placeholder', 'alt', 'content']) {
        if (!element.hasAttribute(attribute)) continue;
        const current = element.getAttribute(attribute);
        const previous = stored[attribute];
        const source = previous && current === previous.rendered ? previous.source : current;
        const rendered = language === 'uz' ? source : translate(source);
        if (current !== rendered) element.setAttribute(attribute, rendered);
        stored[attribute] = { source, rendered };
      }
      originalAttributes.set(element, stored);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder'] });
  }
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; render(); });
  });
  select.addEventListener('change', () => {
    language = select.value;
    try { localStorage.setItem('mahorat_language', language); } catch {}
    render();
    window.dispatchEvent(new Event('resize'));
  });
  render();
})();
