const ADMIN_PASSWORD = 'omad';
const SETTINGS_KEY = 'mahorat_site_settings';
const SESSION_KEY = 'mahorat_admin_logged_in';
const DEFAULT_SETTINGS = {
  phone: '+998 90 123 45 67',
  email: 'info@mahoratmaktabi.uz',
  address: 'Namangan shahri',
  telegram: 'mahorat_maktabi_namangan',
  instagram: 'mahorat_maktabi',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Namangan+shahri',
  workHours: 'Dushanba–Shanba, 08:00–18:00'
};

const kirish = document.querySelector('#adminKirish');
const panel = document.querySelector('#adminPanel');
const kirishForm = document.querySelector('#kirishForm');
const sozlamaForm = document.querySelector('#sozlamaForm');
const kirishXabar = document.querySelector('#kirishXabar');
const saqlashXabar = document.querySelector('#saqlashXabar');

function sozlamalarniOlish() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }; }
  catch (error) { return { ...DEFAULT_SETTINGS }; }
}

function formaniToldirish() {
  const sozlama = sozlamalarniOlish();
  Object.entries(sozlama).forEach(([nom, qiymat]) => {
    if (sozlamaForm.elements[nom]) sozlamaForm.elements[nom].value = qiymat;
  });
}

function panelniOchish() {
  kirish.hidden = true;
  panel.hidden = false;
  formaniToldirish();
}

if (sessionStorage.getItem(SESSION_KEY) === '1') panelniOchish();

kirishForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (document.querySelector('#adminParol').value === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, '1');
    panelniOchish();
  } else {
    kirishXabar.textContent = 'Parol noto‘g‘ri. Qayta urinib ko‘ring.';
    kirishForm.classList.remove('silkinish');
    requestAnimationFrame(() => kirishForm.classList.add('silkinish'));
  }
});

sozlamaForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const qiymatlar = Object.fromEntries(new FormData(sozlamaForm).entries());
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(qiymatlar));
  saqlashXabar.textContent = '✓ Muvaffaqiyatli saqlandi';
  setTimeout(() => { saqlashXabar.textContent = ''; }, 2600);
});

document.querySelector('#tiklashTugma').addEventListener('click', () => {
  localStorage.removeItem(SETTINGS_KEY);
  formaniToldirish();
  saqlashXabar.textContent = 'Standart ma’lumotlar tiklandi';
});

document.querySelector('#chiqishTugma').addEventListener('click', () => {
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
});
