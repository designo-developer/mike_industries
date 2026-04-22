const navLinks = document.querySelectorAll('.main-nav a');
const sections = document.querySelectorAll('.content-section');
const authTabs = document.querySelectorAll('[data-auth-tab]');
const signinForm = document.getElementById('signin-form');
const signupForm = document.getElementById('signup-form');
const authMessage = document.getElementById('auth-message');
const codeNote = document.getElementById('code-sent-note');
const sendCodeButton = document.getElementById('send-code-button');
const dashboardName = document.getElementById('dashboard-name');
const dashboardEmail = document.getElementById('dashboard-email');
const dashboardRegistered = document.getElementById('dashboard-registered');
const logoutButton = document.getElementById('logout-button');
const switchAccountButton = document.getElementById('switch-account-button');

let pendingVerification = null;

const loadUsers = () => JSON.parse(localStorage.getItem('miUsers') || '{}');
const saveUsers = users => localStorage.setItem('miUsers', JSON.stringify(users));
const getCurrentEmail = () => localStorage.getItem('miCurrent');
const setCurrentEmail = email => localStorage.setItem('miCurrent', email);
const clearCurrentEmail = () => localStorage.removeItem('miCurrent');

const formatDate = dateString => new Date(dateString).toLocaleString();
const loadPendingVerification = () => {
  const stored = localStorage.getItem('miPending');
  if (stored) {
    try {
      pendingVerification = JSON.parse(stored);
    } catch {
      pendingVerification = null;
    }
  }
};
const savePendingVerification = () => {
  if (pendingVerification) {
    localStorage.setItem('miPending', JSON.stringify(pendingVerification));
  }
};
const clearPendingVerification = () => {
  pendingVerification = null;
  localStorage.removeItem('miPending');
  codeNote.textContent = '';
};

const showMessage = (message, type = 'info') => {
  authMessage.textContent = message;
  authMessage.style.color = type === 'error' ? '#f87171' : 'var(--accent)';
};

const switchAuthTab = tabName => {
  authTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.authTab === tabName));
  signinForm.classList.toggle('active', tabName === 'signin');
  signupForm.classList.toggle('active', tabName === 'signup');
  showMessage('');
};

const renderDashboard = () => {
  const email = getCurrentEmail();
  const users = loadUsers();
  const user = email ? users[email] : null;
  if (!user) {
    showSection('auth');
    return;
  }

  dashboardName.textContent = user.email.split('@')[0] || 'Member';
  dashboardEmail.textContent = user.email;
  dashboardRegistered.textContent = formatDate(user.registered);
};

const showSection = targetId => {
  sections.forEach(section => {
    section.classList.toggle('active', section.id === targetId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (targetId === 'dashboard') {
    renderDashboard();
  }

  if (targetId === 'auth') {
    switchAuthTab('signin');
  }
};

const sendVerificationCode = email => {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  pendingVerification = { email, code, created: new Date().toISOString() };
  savePendingVerification();
  codeNote.textContent = 'Verification code sent to your Gmail address.';
  showMessage(`Verification code sent to ${email}. Use code ${code} to continue.`, 'info');
};

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      event.preventDefault();
      showSection(targetId.slice(1));
    }
  });
});

authTabs.forEach(tab => {
  tab.addEventListener('click', () => switchAuthTab(tab.dataset.authTab));
});

sendCodeButton.addEventListener('click', () => {
  const emailInput = document.getElementById('signup-email');
  const email = emailInput.value.trim().toLowerCase();
  
  if (!email || !email.endsWith('@gmail.com')) {
    showMessage('Use a valid Gmail address to create your account.', 'error');
    return;
  }
  
  const users = loadUsers();
  if (users[email]) {
    showMessage('⚠️ This Gmail account is already registered. This account is being used by another user. Please sign in instead or use a different email.', 'error');
    return;
  }
  
  sendVerificationCode(email);
});

// Auto-check email on input
document.getElementById('signup-email').addEventListener('change', () => {
  const emailInput = document.getElementById('signup-email');
  const email = emailInput.value.trim().toLowerCase();
  
  if (!email) return;
  
  if (!email.endsWith('@gmail.com')) {
    showMessage('⚠️ Please use a valid Gmail address (example@gmail.com).', 'error');
    return;
  }
  
  const users = loadUsers();
  if (users[email]) {
    showMessage('⚠️ This account is already registered! Another user is using this Gmail. Please sign in or use a different email.', 'error');
    sendCodeButton.disabled = true;
    return;
  }
  
  sendCodeButton.disabled = false;
  showMessage('✓ Email verified. Click "Send verification code" to proceed.', 'info');
});

signupForm.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const codeInput = document.getElementById('signup-code').value.trim();
  const password = document.getElementById('signup-password').value;
  const passwordConfirm = document.getElementById('signup-password-confirm').value;

  if (!pendingVerification || pendingVerification.email !== email) {
    showMessage('Please send the verification code to your Gmail account first.', 'error');
    return;
  }

  if (pendingVerification.code !== codeInput) {
    showMessage('The verification code does not match. Please check your email.', 'error');
    return;
  }

  if (password.length < 6) {
    showMessage('Choose a password with at least 6 characters.', 'error');
    return;
  }

  if (password !== passwordConfirm) {
    showMessage('Passwords do not match.', 'error');
    return;
  }

  const users = loadUsers();
  if (users[email]) {
    showMessage('⚠️ Account Registration Failed: This Gmail account is already in use by another user. Please sign in with existing account or contact support.', 'error');
    clearPendingVerification();
    return;
  }

  users[email] = {
    email,
    password,
    registered: new Date().toISOString(),
  };
  saveUsers(users);
  setCurrentEmail(email);
  clearPendingVerification();
  showMessage('✓ Account created successfully. Redirecting to dashboard...', 'info');
  showSection('dashboard');
});

signinForm.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('signin-email').value.trim().toLowerCase();
  const password = document.getElementById('signin-password').value;
  const users = loadUsers();
  const user = users[email];

  if (!user) {
    showMessage('⚠️ No account found with this email. Please sign up to create a new account.', 'error');
    return;
  }

  if (user.password !== password) {
    showMessage('❌ Password incorrect. Please try again or reset your password.', 'error');
    return;
  }

  setCurrentEmail(email);
  showMessage('✓ Signed in successfully. Redirecting to dashboard...', 'info');
  showSection('dashboard');
});

logoutButton.addEventListener('click', () => {
  clearCurrentEmail();
  showMessage('You have been logged out.');
  showSection('auth');
});

switchAccountButton.addEventListener('click', () => {
  clearCurrentEmail();
  showMessage('Please sign in with another account.');
  showSection('auth');
});

window.addEventListener('DOMContentLoaded', () => {
  loadPendingVerification();
  const currentEmail = getCurrentEmail();
  const hash = window.location.hash ? window.location.hash.slice(1) : 'home';

  if (currentEmail && loadUsers()[currentEmail]) {
    showSection('dashboard');
  } else {
    showSection(hash);
  }
});
