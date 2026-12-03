export function initDialog() {
  const dialog = document.querySelector('#article');
  dialog.setAttribute('aria-labelledby', 'article-title');
  const content = document.querySelector('#article-content');
  document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
    const template = document.getElementById(button.dataset.project);
    document.querySelector('#article-title').textContent = button.dataset.projectTitle;
    content.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
    dialog.scrollTop = 0;
  }));
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  } });
}
