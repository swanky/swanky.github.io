// Support both links to the new exercise and bookmarks to a former step.
export function linkPractice(root) {
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !root.contains(target)) return;
    for (let node = target; node; node = node.parentElement) {
      if (node.matches('details')) node.open = true;
      if (node === root) break;
    }
    target.scrollIntoView({ behavior: 'instant' });
  }
  reveal();
  window.addEventListener('hashchange', reveal);
  // Following a link again after closing the exercise won't fire hashchange.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (link && link.href === location.href) reveal();
  });
}
