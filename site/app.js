/* ==========================================================================
   VELORA SCRIPT: the two interactive parts of the site.
     1. Collection filter  (home page)
     2. Finish picker      (product pages)
   Everything else, including the animations, is done in style.css.
   Edit this file directly, save it and reload the browser. No build needed.
   ========================================================================== */


// ==================== 1. COLLECTION FILTER ====================

// All filter buttons. On product pages there are none, so this part does nothing there.
const filterButtons = document.querySelectorAll('[data-filter]');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Code of the clicked button, for example "gift" or "all"
    const chosen = button.dataset.filter;

    // Mark the clicked button as selected and all others as not selected
    filterButtons.forEach(other => other.setAttribute('aria-pressed', other === button));

    // Show a card if "All" is chosen or if its categories include the chosen code
    document.querySelectorAll('.collection .card').forEach(card => {
      const categories = card.dataset.cats.split(' ');
      card.hidden = chosen !== 'all' && !categories.includes(chosen);
    });
  });
});


// ==================== 2. FINISH PICKER ====================

// The large tumbler image on a product page
const mainImage = document.getElementById('shot');

// Shows one finish. "option" is the chosen radio button; its data-... values come from build.py.
function showFinish(option) {
  mainImage.src = option.dataset.src; // swap the image
  mainImage.alt = option.dataset.alt; // update its description for screen readers

  // Change the color of the light behind the tumbler (--fin in style.css)
  mainImage.closest('.stage').style.setProperty('--fin', option.dataset.hex);
}

document.querySelectorAll('[name=finish]').forEach(option => {
  // Load every finish in advance so switching is instant
  new Image().src = option.dataset.src;

  // Switch when the visitor chooses another finish
  option.addEventListener('change', () => showFinish(option));

  // Some browsers remember the last choice after a reload, so show the selected one
  if (option.checked) showFinish(option);
});
