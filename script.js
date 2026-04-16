const form = document.getElementById('signup-form');
const message = document.getElementById('form-message');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    message.textContent = 'Deine Anfrage wurde empfangen. Wir prüfen sie und melden uns bald.';
    form.reset();
  });
}
