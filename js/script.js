// Hash password with SHA-256 using Web Crypto API
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Language dictionary with all keys including forgot password
const translations = {
  en: {
    welcome: "Welcome to Onesmos Nesib Academy",
    studentLogin: "Student Login",
    register: "Register New Student",
    adminDashboard: "Admin Dashboard",
    adminHeader: "Admin Dashboard - Update Scores & Passwords",
    searchPlaceholder: "Search student by name",
    passwordPlaceholderSet: "Set password",
    passwordPlaceholderKeep: "Leave empty to keep current",
    saveButton: "Save Scores & Password",
    studentLoginHeader: "Student Login",
    fullName: "Full Name",
    password: "Password",
    loginButton: "Login",
    studentDashboardHeader: "Student Dashboard",
    logout: "Logout",
    averageResultPass: "You PASSED 🎉",
    averageResultFail: "You FAILED 😞",
    registrationHeader: "Student Registration",
    fullNameLabel: "Full Name",
    emailLabel: "Email",
    phoneLabel: "Phone Number",
    uploadFileLabel: "Upload Description File",
    registerButton: "Register",
    themeToggle: "Toggle Theme",
    languageSelectLabel: "Language",
    forgotPassword: "Forgot Password?",
    forgotPasswordHeader: "Forgot Password",
    submitRequest: "Submit Request",
    cancel: "Cancel"
  },
  om: {
    welcome: "Baga Nagaan Dhuftan Mana Barumsaa Onesmos Nesib",
    studentLogin: "Seensa Barataa",
    register: "Barataa Haaraa Galmeessi",
    adminDashboard: "Guddina Bulchaa - Fooyyessi Bu'aa fi Jecha Itti Fayyadamaa",
    searchPlaceholder: "Barataa maqaan barbaadi",
    passwordPlaceholderSet: "Jecha iccitii kaa'i",
    passwordPlaceholderKeep: "Kaayyoo jijjiirraa hin godhuuf bakka bu'aa dhiisi",
    saveButton: "Bu'aa fi Jecha Iccitii Eeggadhu",
    studentLoginHeader: "Seensa Barataa",
    fullName: "Maqaa Guutuu",
    password: "Jecha Iccitii",
    loginButton: "Seeni",
    studentDashboardHeader: "Guddina Barataa",
    logout: "Bahi",
    averageResultPass: "TARKAANFII GOOTAN 🎉",
    averageResultFail: "DADAMBAWWAN 😞",
    registrationHeader: "Galmee Barataa",
    fullNameLabel: "Maqaa Guutuu",
    emailLabel: "Imeelii",
    phoneLabel: "Lakkoofsa Bilbilaa",
    uploadFileLabel: "Faayilii Ibsa Olkaa'i",
    registerButton: "Galmeessi",
    themeToggle: "Bakka Jijjiiri",
    languageSelectLabel: "Afaan",
    forgotPassword: "Jecha Iccitii Dagachuu?",
    forgotPasswordHeader: "Jecha Iccitii Dagachuu",
    submitRequest: "Gaaffii Ergaa",
    cancel: "Haquu"
  }
};

// Apply translations to elements with data-i18n attribute
function setLanguage(lang) {
  localStorage.setItem('language', lang);
  applyTranslations(lang);
}

function applyTranslations(lang) {
  const t = translations[lang] || translations.en;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if(t[key]) {
      if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea' || el.tagName.toLowerCase() === 'select') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Password inputs placeholders update
  document.querySelectorAll('.password-input').forEach(input => {
    if(input.value.trim() === '') {
      input.placeholder = t.passwordPlaceholderKeep;
    }
  });

  // Search bar placeholder
  const searchBar = document.getElementById('search-bar');
  if(searchBar) searchBar.placeholder = t.searchPlaceholder;
}

// Theme toggle
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);

  const btn = document.getElementById('theme-toggle');
  if(btn) btn.textContent = translations[localStorage.getItem('language') || 'en'].themeToggle;
}

// Setup on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const savedLang = localStorage.getItem('language') || 'en';
  applyTranslations(savedLang);

  // Language selector
  const langSelect = document.getElementById('lang-select');
  if(langSelect){
    langSelect.value = savedLang;
    langSelect.addEventListener('change', e => {
      setLanguage(e.target.value);
    });
  }

  // Theme toggle button
  const themeBtn = document.getElementById('theme-toggle');
  if(themeBtn){
    themeBtn.addEventListener('click', toggleTheme);
    themeBtn.textContent = translations[savedLang].themeToggle;
  }

  // Forgot Password UI toggle handlers
  const forgotLink = document.getElementById('forgot-password-link');
  const loginForm = document.getElementById('login-form');
  const forgotForm = document.getElementById('forgot-password-form');
  const cancelForgotBtn = document.getElementById('cancel-fp');

  if(forgotLink && loginForm && forgotForm && cancelForgotBtn){
    forgotLink.addEventListener('click', e => {
      e.preventDefault();
      loginForm.style.display = 'none';
      forgotForm.style.display = 'block';
    });

    cancelForgotBtn.addEventListener('click', () => {
      forgotForm.style.display = 'none';
      loginForm.style.display = 'block';
    });

    forgotForm.addEventListener('submit', e => {
      e.preventDefault();
      const fullname = document.getElementById('fp-fullname').value.trim();
      const email = document.getElementById('fp-email').value.trim();

      if(!fullname || !email){
        alert('Please fill in all fields.');
        return;
      }

      // TODO: Integrate with Formspree or backend here
      alert(`Password reset request sent for ${fullname}. Admin will contact you soon.`);

      e.target.reset();
      forgotForm.style.display = 'none';
      loginForm.style.display = 'block';
    });
  }
});
