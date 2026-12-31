const logoUrl = new URL(
  '../../../login/veda/img/IEEE%20GRSS.jpg',
  import.meta.url
).href;

// The footer sits beside #app rather than inside it because React owns
// everything under #app and discards foreign nodes when it renders.
document.getElementById('app').insertAdjacentHTML(
  'afterend',
  `<footer class="veda-footer" role="contentinfo">
    <div class="veda-footer__container">
      <img class="veda-footer__logo" src="${logoUrl}" alt="IEEE GRSS">
      <p class="veda-footer__copy">© Copyright 2025 IEEE – All rights reserved. A public charity, IEEE is the world’s largest technical professional organization dedicated to advancing technology for the benefit of humanity.</p>
    </div>
  </footer>`
);
