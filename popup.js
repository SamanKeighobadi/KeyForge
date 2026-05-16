// ===== DOM Elements =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Tab navigation
const tabs = $$('.tab');
const panels = $$('.panel');

// Password elements
const passwordText = $('#password-text');
const passwordLengthSlider = $('#password-length');
const lengthValue = $('#length-value');
const includeUppercase = $('#include-uppercase');
const includeLowercase = $('#include-lowercase');
const includeNumbers = $('#include-numbers');
const includeSymbols = $('#include-symbols');
const excludeChars = $('#exclude-chars');
const strengthFill = $('#strength-fill');
const strengthLabel = $('#strength-label');
const generatePasswordBtn = $('#generate-password-btn');
const copyPasswordBtn = $('#copy-password');
const regeneratePasswordBtn = $('#regenerate-password');
const passwordHistory = $('#password-history');
const clearHistoryBtn = $('#clear-history');

// Secret key elements
const secretText = $('#secret-text');
const secretLengthSlider = $('#secret-length');
const secretLengthValue = $('#secret-length-value');
const encodingRadios = $$('input[name="encoding"]');
const keyEntropy = $('#key-entropy');
const keyOutputLength = $('#key-output-length');
const generateSecretBtn = $('#generate-secret-btn');
const copySecretBtn = $('#copy-secret');
const regenerateSecretBtn = $('#regenerate-secret');

// Toast
const toast = $('#toast');
const toastText = $('#toast-text');

// History storage
let history = [];

// ===== Character Sets =====
const CHARSETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?/~`'
};

// ===== Tab Navigation =====
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const targetPanel = $(`#${tab.dataset.tab}-panel`);
    targetPanel.classList.add('active');
  });
});

// ===== Slider Value Updates =====
passwordLengthSlider.addEventListener('input', () => {
  lengthValue.textContent = passwordLengthSlider.value;
});

secretLengthSlider.addEventListener('input', () => {
  secretLengthValue.textContent = secretLengthSlider.value;
  updateKeyInfo();
});

// ===== Password Strength Calculator =====
function calculateStrength(password, options) {
  let charsetSize = 0;
  if (options.uppercase) charsetSize += 26;
  if (options.lowercase) charsetSize += 26;
  if (options.numbers) charsetSize += 10;
  if (options.symbols) charsetSize += 29;

  if (charsetSize === 0) return { score: 0, label: '—', class: '' };

  const entropy = Math.log2(charsetSize) * password.length;

  if (entropy < 30) return { score: 1, label: 'Weak', class: 'weak' };
  if (entropy < 50) return { score: 2, label: 'Fair', class: 'fair' };
  if (entropy < 70) return { score: 3, label: 'Good', class: 'good' };
  if (entropy < 100) return { score: 4, label: 'Strong', class: 'strong' };
  return { score: 5, label: 'Very Strong', class: 'very-strong' };
}

function updateStrengthBar(password, options) {
  const strength = calculateStrength(password, options);

  strengthFill.className = 'strength-fill';
  strengthLabel.className = 'strength-label';

  if (strength.class) {
    strengthFill.classList.add(strength.class);
    strengthLabel.classList.add(strength.class);
  }

  strengthLabel.textContent = strength.label;
}

// ===== Password Generator =====
function generatePassword() {
  const length = parseInt(passwordLengthSlider.value);
  const options = {
    uppercase: includeUppercase.checked,
    lowercase: includeLowercase.checked,
    numbers: includeNumbers.checked,
    symbols: includeSymbols.checked
  };
  const exclude = excludeChars.value;

  // Build character pool
  let charset = '';
  if (options.uppercase) charset += CHARSETS.uppercase;
  if (options.lowercase) charset += CHARSETS.lowercase;
  if (options.numbers) charset += CHARSETS.numbers;
  if (options.symbols) charset += CHARSETS.symbols;

  // Remove excluded characters
  if (exclude) {
    const excludeSet = new Set(exclude.split(''));
    charset = charset.split('').filter(c => !excludeSet.has(c)).join('');
  }

  if (charset.length === 0) {
    showToast('Select at least one character type!', true);
    return '';
  }

  // Ensure at least one character from each selected set (if length allows)
  let password = '';
  const requiredChars = [];

  if (options.uppercase) {
    const filtered = CHARSETS.uppercase.split('').filter(c => !exclude.includes(c));
    if (filtered.length) requiredChars.push(filtered[cryptoRandom(filtered.length)]);
  }
  if (options.lowercase) {
    const filtered = CHARSETS.lowercase.split('').filter(c => !exclude.includes(c));
    if (filtered.length) requiredChars.push(filtered[cryptoRandom(filtered.length)]);
  }
  if (options.numbers) {
    const filtered = CHARSETS.numbers.split('').filter(c => !exclude.includes(c));
    if (filtered.length) requiredChars.push(filtered[cryptoRandom(filtered.length)]);
  }
  if (options.symbols) {
    const filtered = CHARSETS.symbols.split('').filter(c => !exclude.includes(c));
    if (filtered.length) requiredChars.push(filtered[cryptoRandom(filtered.length)]);
  }

  // Fill remaining length with random chars
  const remaining = length - requiredChars.length;
  for (let i = 0; i < remaining; i++) {
    password += charset[cryptoRandom(charset.length)];
  }

  // Insert required chars at random positions
  for (const char of requiredChars) {
    const pos = cryptoRandom(password.length + 1);
    password = password.slice(0, pos) + char + password.slice(pos);
  }

  return password.slice(0, length);
}

// ===== Crypto-Secure Random =====
function cryptoRandom(max) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

// ===== Secret Key Generator =====
function generateSecretKey() {
  const byteLength = parseInt(secretLengthSlider.value);
  const encoding = getSelectedEncoding();

  // Generate random bytes
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);

  let result = '';

  switch (encoding) {
    case 'hex':
      result = Array.from(bytes)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
      break;

    case 'base64':
      result = btoa(String.fromCharCode(...bytes));
      break;

    case 'base64url':
      result = btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
      break;
  }

  return result;
}

function getSelectedEncoding() {
  for (const radio of encodingRadios) {
    if (radio.checked) return radio.value;
  }
  return 'hex';
}

function updateKeyInfo() {
  const byteLength = parseInt(secretLengthSlider.value);
  const encoding = getSelectedEncoding();
  const entropyBits = byteLength * 8;

  let outputLen;
  switch (encoding) {
    case 'hex':
      outputLen = byteLength * 2;
      break;
    case 'base64':
    case 'base64url':
      outputLen = Math.ceil(byteLength / 3) * 4;
      break;
  }

  keyEntropy.textContent = `${entropyBits} bits`;
  keyOutputLength.textContent = `${outputLen} chars`;
}

// Encoding change listener
encodingRadios.forEach(radio => {
  radio.addEventListener('change', updateKeyInfo);
});

// ===== Copy to Clipboard =====
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!');
  } catch (err) {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('Copied to clipboard!');
  }
}

// ===== Toast Notification =====
let toastTimeout;

function showToast(message, isError = false) {
  clearTimeout(toastTimeout);
  toastText.textContent = message;
  toast.style.background = isError ? 'var(--danger)' : 'var(--success)';
  toast.classList.add('show');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// ===== History Management =====
function addToHistory(password) {
  history.unshift(password);
  if (history.length > 5) history.pop();
  renderHistory();
}

function renderHistory() {
  passwordHistory.innerHTML = '';
  if (history.length === 0) {
    passwordHistory.innerHTML = '<li style="font-size:11px;color:var(--text-muted);text-align:center;padding:8px;">No passwords generated yet</li>';
    return;
  }

  history.forEach((pw, idx) => {
    const li = document.createElement('li');
    li.className = 'history-item';
    const truncated = pw.length > 28 ? pw.slice(0, 28) + '...' : pw;
    li.innerHTML = `
      <span title="${pw}">${truncated}</span>
      <button class="copy-mini" data-index="${idx}" title="Copy">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
      </button>
    `;

    // Click to copy
    li.querySelector('.copy-mini').addEventListener('click', (e) => {
      e.stopPropagation();
      copyToClipboard(history[idx]);
    });

    li.addEventListener('click', () => {
      copyToClipboard(pw);
    });

    passwordHistory.appendChild(li);
  });
}

// ===== Event Listeners =====

// Generate Password
generatePasswordBtn.addEventListener('click', () => {
  const password = generatePassword();
  if (password) {
    passwordText.textContent = password;
    updateStrengthBar(password, {
      uppercase: includeUppercase.checked,
      lowercase: includeLowercase.checked,
      numbers: includeNumbers.checked,
      symbols: includeSymbols.checked
    });
    addToHistory(password);
  }
});

// Regenerate Password
regeneratePasswordBtn.addEventListener('click', () => {
  generatePasswordBtn.click();
});

// Copy Password
copyPasswordBtn.addEventListener('click', () => {
  const password = passwordText.textContent;
  if (password && password !== 'Click Generate') {
    copyToClipboard(password);
  }
});

// Generate Secret Key
generateSecretBtn.addEventListener('click', () => {
  const key = generateSecretKey();
  secretText.textContent = key;
});

// Regenerate Secret Key
regenerateSecretBtn.addEventListener('click', () => {
  generateSecretBtn.click();
});

// Copy Secret Key
copySecretBtn.addEventListener('click', () => {
  const key = secretText.textContent;
  if (key && key !== 'Click Generate') {
    copyToClipboard(key);
  }
});

// Clear History
clearHistoryBtn.addEventListener('click', () => {
  history = [];
  renderHistory();
});

// ===== Initialization =====
updateKeyInfo();
renderHistory();

// Auto-generate on open
setTimeout(() => {
  generatePasswordBtn.click();
  generateSecretBtn.click();
}, 100);
