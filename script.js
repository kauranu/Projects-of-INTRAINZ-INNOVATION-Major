// Helper selectors
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmPasswordError');

function setValid(el) {
  el.classList.remove('is-invalid');
  el.classList.add('is-valid');
}
function setInvalid(el) {
  el.classList.remove('is-valid');
  el.classList.add('is-invalid');
}
function clearState(el) {
  el.classList.remove('is-valid');
  el.classList.remove('is-invalid');
}

// Validation functions return boolean
function validateName() {
  const val = nameInput.value.trim();
  if (val.length === 0) {
    nameError.textContent = 'Name is required.';
    setInvalid(nameInput);
    return false;
  }
  if (val.length < 2) {
    nameError.textContent = 'Name must be at least 2 characters long.';
    setInvalid(nameInput);
    return false;
  }
  nameError.textContent = '';
  setValid(nameInput);
  return true;
}

function validateEmail() {
  const val = emailInput.value.trim();
  if (val.length === 0) {
    emailError.textContent = 'Email is required.';
    setInvalid(emailInput);
    return false;
  }
  // basic email check (contains @ and at least one dot after @)
  const atIndex = val.indexOf('@');
  const dotAfter = atIndex > 0 ? val.indexOf('.', atIndex) : -1;
  if (atIndex === -1 || dotAfter === -1) {
    emailError.textContent = 'Enter a valid email address.';
    setInvalid(emailInput);
    return false;
  }
  emailError.textContent = '';
  setValid(emailInput);
  return true;
}

function validatePhone() {
  const val = phoneInput.value.trim();
  if (val.length === 0) {
    phoneError.textContent = 'Phone number is required.';
    setInvalid(phoneInput);
    return false;
  }
  if (!/^\d{10}$/.test(val)) {
    phoneError.textContent = 'Phone must be a 10-digit number.';
    setInvalid(phoneInput);
    return false;
  }
  if (val === '1234567890') {
    phoneError.textContent = 'Enter a valid phone number (not 1234567890).';
    setInvalid(phoneInput);
    return false;
  }
  phoneError.textContent = '';
  setValid(phoneInput);
  return true;
}

function validatePassword() {
  const pass = passwordInput.value;
  const nameVal = nameInput.value.trim().toLowerCase();
  if (pass.length === 0) {
    passwordError.textContent = 'Password is required.';
    setInvalid(passwordInput);
    return false;
  }
  if (pass.length < 8) {
    passwordError.textContent = 'Password must be at least 8 characters.';
    setInvalid(passwordInput);
    return false;
  }
  if (pass.toLowerCase() === 'password') {
    passwordError.textContent = 'Password cannot be "password".';
    setInvalid(passwordInput);
    return false;
  }
  if (nameVal && pass.toLowerCase().includes(nameVal)) {
    passwordError.textContent = 'Password should not contain your name.';
    setInvalid(passwordInput);
    return false;
  }
  passwordError.textContent = '';
  setValid(passwordInput);
  return true;
}

function validateConfirm() {
  const pass = passwordInput.value;
  const confirm = confirmInput.value;
  if (confirm.length === 0) {
    confirmError.textContent = 'Please confirm your password.';
    setInvalid(confirmInput);
    return false;
  }
  if (pass !== confirm) {
    confirmError.textContent = 'Passwords do not match.';
    setInvalid(confirmInput);
    return false;
  }
  confirmError.textContent = '';
  setValid(confirmInput);
  return true;
}

// Live validation event listeners
nameInput.addEventListener('input', () => {
  validateName();
  // re-validate password if it depends on name
  if (passwordInput.value.length) validatePassword();
});

emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);
passwordInput.addEventListener('input', () => {
  validatePassword();
  // confirm password depends on password
  if (confirmInput.value.length) validateConfirm();
});
confirmInput.addEventListener('input', validateConfirm);

// Optional: validate on blur as well to give feedback when user leaves field
[nameInput, emailInput, phoneInput, passwordInput, confirmInput].forEach(el => {
  el.addEventListener('blur', () => {
    // if field is empty, clear styling to avoid forcing red until user interacts
    if (!el.value) {
      clearState(el);
      const id = el.id;
      if (id === 'fullName') nameError.textContent = '';
      if (id === 'email') emailError.textContent = '';
      if (id === 'phone') phoneError.textContent = '';
      if (id === 'password') passwordError.textContent = '';
      if (id === 'confirmPassword') confirmError.textContent = '';
      return;
    }
    // otherwise run appropriate validation on blur
    if (el === nameInput) validateName();
    if (el === emailInput) validateEmail();
    if (el === phoneInput) validatePhone();
    if (el === passwordInput) validatePassword();
    if (el === confirmInput) validateConfirm();
  });
});

// Final submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  // run all validators
  const okName = validateName();
  const okEmail = validateEmail();
  const okPhone = validatePhone();
  const okPass = validatePassword();
  const okConfirm = validateConfirm();

  if (okName && okEmail && okPhone && okPass && okConfirm) {
    // success action: you can replace with AJAX or redirect
    alert('Registration Successful!');
    form.reset();
    // clear valid/invalid states
    [nameInput, emailInput, phoneInput, passwordInput, confirmInput].forEach(clearState);
    // clear messages
    [nameError, emailError, phoneError, passwordError, confirmError].forEach(n => n.textContent = '');
  } else {
    // focus first invalid field
    const firstInvalid = document.querySelector('.is-invalid');
    if (firstInvalid) firstInvalid.focus();
  }
});
