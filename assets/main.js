// Mark JS as available and assemble the mailto link only on click (anti-spam).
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
  window.location.href = 'mai' + 'lto:' + user + '@' + host;
});
