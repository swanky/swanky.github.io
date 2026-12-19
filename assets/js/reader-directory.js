// Native disclosures work without JavaScript. Keep the chosen subject on reload and Back.
const list = document.querySelector('.wr-routes');
function fromHash() {
  // Old directory links target the summary, current links target its disclosure.
  return document.getElementById(location.hash.slice(1))?.closest('.wr-routes details');
}

function reveal() {
  const topic = fromHash();
  if (topic) topic.open = true;
}

for (const topic of list.querySelectorAll('details')) {
  topic.addEventListener('toggle', () => {
    const selected = fromHash();
    if (topic.open) {
      if (selected !== topic) history.replaceState(history.state, '', '#' + topic.id);
      // Closing a group above this one may have moved the new title behind the header.
      const header = document.getElementById('header');
      const {top, bottom} = topic.getBoundingClientRect();
      if (top < header.getBoundingClientRect().bottom || bottom > innerHeight) {
        topic.scrollIntoView({block: 'start', behavior: 'instant'});
      }
    } else if (selected === topic) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
  });
}
window.addEventListener('hashchange', reveal);
reveal();
