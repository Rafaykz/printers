(() => {
  const query = new URLSearchParams(location.search);
  const topic = printEminiTopics[query.get('topic')];
  const resource = printEminiReferences[query.get('resource')];
  if (!topic && !resource) return;
  const box = document.createElement('dialog');
  box.className = 'pe-dialog guide-reader';
  const title = document.createElement('h2');
  title.id = 'reader-heading';
  title.textContent = topic ? topic[0] : 'Resource address';
  box.setAttribute('aria-labelledby', title.id);
  const close = document.createElement('button');
  close.className = 'btn-close';
  close.setAttribute('aria-label', 'Close');
  close.onclick = () => box.close();
  box.append(close, title);
  if (topic) {
    for (const [heading, paragraphs] of topic[1]) {
      const section = document.createElement('h3');
      section.textContent = heading;
      box.append(section);
      for (const text of paragraphs) {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        box.append(paragraph);
      }
    }
  } else {
    const label = document.createElement('label');
    label.textContent = 'Select and copy the original resource address';
    const input = document.createElement('input');
    input.className = 'form-control mt-2';
    input.readOnly = true;
    input.value = resource;
    input.onclick = () => input.select();
    label.append(input);
    box.append(label);
  }
  document.body.append(box);
  box.addEventListener('close', () => {
    box.remove();
    history.replaceState(null, '', location.pathname + location.hash);
  });
  box.showModal();
})();
