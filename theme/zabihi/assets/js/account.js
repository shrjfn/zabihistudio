/* Log in / create account: swaps the two forms without a page load.
   Without this script the tabs are ordinary links and the server shows the right form.
   Shared by the WordPress theme (woocommerce/myaccount/form-login.php) and the static preview. */
(function () {
  'use strict';

  var auth = document.querySelector('.auth');
  if (!auth) return;
  var tabs = Array.prototype.slice.call(auth.querySelectorAll('[data-auth]'));

  function show(view) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-auth') === view;
      if (on) tab.setAttribute('aria-current', 'true'); else tab.removeAttribute('aria-current');
      document.getElementById('auth-' + tab.getAttribute('data-auth')).hidden = !on;
    });
    // an error from the other form no longer applies
    var notices = auth.querySelector('.woocommerce-notices-wrapper');
    if (notices) notices.innerHTML = '';
  }

  auth.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-auth]');
    if (!tab || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (tab.hasAttribute('aria-current')) return;
    show(tab.getAttribute('data-auth'));
    history.replaceState(null, '', tab.href);
  });
})();
