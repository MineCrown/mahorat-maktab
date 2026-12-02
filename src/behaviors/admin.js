const ADMIN_PASSWORD = 'omad';
const SETTINGS_KEY = 'mahorat_site_settings';
const SESSION_KEY = 'mahorat_admin_logged_in';
const DEFAULT_SETTINGS = {
  phone: '+998 95 422 00 44',
  email: 'info@mahoratmaktabi.uz',
  address: 'Namangan shahri',
  telegram: 'mahorat_maktabi_namangan',
  instagram: 'mahorat_maktabi',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Namangan+shahri',
  workHours: 'Dushanba–Shanba, 08:00–18:00'
};
const DEFAULT_GRANTS = [['Omina Nabiyeva','Eng yuqori natija','9-sinf / Aniq fanlar','98','100'],['Azizbek Karimov','Yuqori reyting','8-sinf / Matematika','95','80'],['Jasmina Tursunova','Barqaror natija','7-sinf / Ingliz tili','93','70'],['Diyorbek Rahmonov','Faol ishtirokchi','6-sinf / Tabiiy fanlar','91','60'],['Malika Usmonova','Mustahkam bilim','9-sinf / Ingliz tili','89','50'],['Sardorbek Qodirov','Yaxshi natija','8-sinf / Aniq fanlar','87','45'],['Shahzoda Islomova','Yuqori intilish','7-sinf / Matematika','85','40'],['Bekzod Xolmatov','Faol tayyorgarlik','6-sinf / Ingliz tili','83','35'],['Dilnoza Yo‘ldosheva','Mehnatsevar o‘quvchi','5-sinf / Umumiy','81','30'],['Kamron Alimasoqmedov','Top 10 yakuni','5-sinf / Umumiy','79','25']];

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
  let grantlar = DEFAULT_GRANTS;
  try { grantlar = JSON.parse(localStorage.getItem('mahorat_grant_results') || 'null') || DEFAULT_GRANTS; } catch (error) {}
  document.querySelector('#grantNatijalari').value = grantlar.map(q => q.join(' | ')).join('\n');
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
  const grantlar = document.querySelector('#grantNatijalari').value.split('\n').map(q => q.split('|').map(v => v.trim())).filter(q => q.length >= 5 && q[0]);
  if (grantlar.length) localStorage.setItem('mahorat_grant_results', JSON.stringify(grantlar));
  saqlashXabar.textContent = '✓ Muvaffaqiyatli saqlandi';
  setTimeout(() => { saqlashXabar.textContent = ''; }, 2600);
});

document.querySelector('#tiklashTugma').addEventListener('click', () => {
  localStorage.removeItem(SETTINGS_KEY);
  formaniToldirish();
  localStorage.removeItem('mahorat_grant_results');
  saqlashXabar.textContent = 'Standart ma’lumotlar tiklandi';
});

const adminMavzu = document.querySelector('#adminMavzu');
if (localStorage.getItem('mahorat_admin_theme') === 'dark') document.body.classList.add('admin-dark');
adminMavzu.addEventListener('click', () => { document.body.classList.toggle('admin-dark'); localStorage.setItem('mahorat_admin_theme', document.body.classList.contains('admin-dark') ? 'dark' : 'light'); });

document.querySelector('#chiqishTugma').addEventListener('click', () => {
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
});
