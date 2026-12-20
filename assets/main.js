// Mark JS as available. The email address is assembled only on click (anti-spam):
// it is then shown, copied and opened in the mail program, if there is one.
// The theme toggle flips data-theme on <html> (initial value set inline in <head>).
var root = document.documentElement;
root.classList.remove('no-js');

document.addEventListener('click', function (e) {
  if (e.target.closest('.theme-toggle')) {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (err) {}
    return;
  }
  var link = e.target.closest('.js-mail');
  if (!link) return;
  e.preventDefault();
  var user = ['leonard', 'vaupel'].join('.');
  var host = ['gmail', 'com'].join('.');
  var address = user + '@' + host;
  var open = function () { window.location.href = 'mai' + 'lto:' + address; };
  link.textContent = address;
  link.classList.add('is-revealed');
  if (!navigator.clipboard) { open(); return; }
  navigator.clipboard.writeText(address).then(function () {
    link.textContent = address + (root.lang === 'en' ? ' (copied)' : ' (kopiert)');
  }).catch(function () {}).then(open);
});
