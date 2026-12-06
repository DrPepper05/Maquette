// Sample page: the form is checked in the browser and nothing is sent anywhere.
const form = document.getElementById('form');
const done = document.getElementById('done');
const error = document.getElementById('error');

// "Choose" buttons pick the package in the form
document.querySelectorAll('[data-plan]').forEach((button) => {
  button.addEventListener('click', () => {
    const radio = form.querySelector(`input[name="plan"][value="${button.dataset.plan}"]`);
    if (radio) radio.checked = true;
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const missing = [...form.querySelectorAll('[required]')].filter((field) => (field.type === 'checkbox' ? !field.checked : !field.value.trim()));
  const email = form.elements.email;
  const badEmail = email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
  form.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'));
  missing.forEach((field) => field.setAttribute('aria-invalid', 'true'));
  if (badEmail) email.setAttribute('aria-invalid', 'true');
  if (missing.length || badEmail) {
    error.textContent = badEmail && !missing.length ? 'Please check your email address.' : 'Please fill in the highlighted fields.';
    error.hidden = false;
    (missing[0] || email).focus();
    return;
  }
  error.hidden = true;
  document.getElementById('who').textContent = form.elements.name.value.trim();
  form.hidden = true;
  done.hidden = false;
  done.focus();
});

document.getElementById('again').addEventListener('click', () => {
  done.hidden = true;
  form.hidden = false;
  form.reset();
  form.elements.name.focus();
});
