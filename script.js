const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Click-to-preview for service photos
const imagePreview = document.getElementById('imagePreview');
if (imagePreview) {
  const previewImage = imagePreview.querySelector('img');
  const previewCaption = imagePreview.querySelector('p');
  const closePreview = () => {
    imagePreview.classList.remove('open');
    imagePreview.setAttribute('aria-hidden', 'true');
    previewImage.src = '';
  };
  document.querySelectorAll('.service-photo, .project-photo').forEach(button => {
    button.addEventListener('click', () => {
      previewImage.src = button.dataset.previewSrc;
      previewImage.alt = button.dataset.previewAlt || '';
      previewCaption.textContent = button.dataset.previewAlt || '';
      imagePreview.classList.add('open');
      imagePreview.setAttribute('aria-hidden', 'false');
    });
  });
  imagePreview.querySelector('.image-preview-close').addEventListener('click', closePreview);
  imagePreview.addEventListener('click', event => {
    if (event.target === imagePreview) closePreview();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePreview();
  });
}


/* Branded entrance animation: dismiss after the page is ready */
const siteLoader = document.getElementById('siteLoader');
if (siteLoader) {
  let loaderDismissed = false;
  const dismissLoader = () => {
    if (loaderDismissed) return;
    loaderDismissed = true;
    window.setTimeout(() => {
      siteLoader.classList.add('is-hidden');
      window.setTimeout(() => siteLoader.remove(), 750);
    }, 2200);
  };
  if (document.readyState === 'complete') dismissLoader();
  else window.addEventListener('load', dismissLoader, { once: true });
  window.setTimeout(dismissLoader, 6000);
}
