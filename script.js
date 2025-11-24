// script.js — simple vanilla JS for menu, search, show thank-you, and form validation
document.addEventListener('DOMContentLoaded', function () {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileSearch = document.getElementById('mobileSearch');
  const searchInput = document.getElementById('searchInput');
  const heroImage = document.getElementById('heroImage');

  // Toggle mobile menu
  if (mobileBtn && mobileMenu) {
    mobileMenu.style.display = 'none';
    mobileBtn.addEventListener('click', function () {
      const wasHidden = mobileMenu.style.display === 'none';
      mobileMenu.style.display = wasHidden ? 'block' : 'none';
      mobileMenu.setAttribute('aria-hidden', wasHidden ? 'false' : 'true');
    });
  }

  // Mobile search handler - navigates to anchors for this single page site
  if (mobileSearch) {
    mobileSearch.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = (searchInput.value || '').toLowerCase();
      if (q.includes('dwarka')) location.hash = '#contact';
      else if (q.includes('palam')) location.hash = '#contact';
      else if (q.includes('uttam')) location.hash = '#contact';
      else location.hash = '#home';
      // close mobile menu after search
      if (mobileMenu) mobileMenu.style.display = 'none';
    });
  }

  // Simple form client-side validation (optional)
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      const phone = quoteForm.querySelector('input[name="phone"]').value.trim();
      if (phone.length < 7) {
        e.preventDefault();
        alert('Please enter a valid phone number.');
      } else {
        // allow submit — Netlify Forms will capture and redirect to /thank-you
      }
    });
  }

  // show thank-you when Netlify redirects to /thank-you (or using redirects file)
  if (location.pathname.endsWith('/thank-you') || location.pathname === '/thank-you') {
    const ty = document.getElementById('thankYou');
    if (ty) {
      ty.style.display = 'block';
      ty.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // If hero image fails to load (because asset not present), show placeholder
  if (heroImage) {
    heroImage.addEventListener('error', function () {
      heroImage.src = 'https://via.placeholder.com/720x420?text=SwiftMovers';
    });
  }
});
