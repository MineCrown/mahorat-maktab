import Support from '../components/Support.jsx';
import React from "react";
export default function Page() {
 return <>
  <header className={"sahifa-boshi"}>
    <div className={"konteyner yuqori-qism"}>
      <nav className={"sayyoh-nav"} aria-label={"Asosiy navigatsiya"}>
        <a className={"logo-qismi"} href={"index.html"}>
          <img src={"img/mahorat-logo-no-BG.png"} alt={"Mahorat maktabi logotipi"} decoding={"async"} />
        </a>
        <button className={"menu-tugma"} type={"button"} aria-label={"Menyuni ochish"}>
          <span>

          </span>
          <span>

          </span>
          <span>

          </span>
        </button>
        <ul className={"havolalar"}>
          <li>
            <a href={"index.html"}>
              {"Asosiy"}
            </a>
          </li>
          <li className={"uzun"}>
            <a href={"maktab-haqida.html"}>
              {"Biz haqimizda"}
            </a>
          </li>
          <li className={"faol"}>
            <a href={"talim.html"}>
              {"Ta’lim"}
            </a>
          </li>
          <li>
            <a href={"yangiliklar.html"}>
              {"Yangiliklar"}
            </a>
          </li>
          <li>
            <a href={"aloqa.html"}>
              {"Aloqa"}
            </a>
          </li>
        
          <li><a href="loyihalar.html">Loyihalar</a></li>
        </ul>
        <div className={"ong-amallar"}>
          <button className={"mavzu-tugma"} type={"button"} aria-label={"Tungi mavzuga o‘tish"}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
              <path d={"M20.1 14.2A8.5 8.5 0 0 1 9.8 3.9a8.9 8.9 0 1 0 10.3 10.3Z"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinejoin={"round"}>

              </path>
            </svg>
          </button>
          <button type="button" className={"aloqa-tugma"} data-apply="true">Ariza topshirish</button>
        </div>
      </nav>
    </div>
  </header>
  <main className={"asosiy-qism"}>
    <section className={"ichki-qahramon education-hero"}>
      <div className={"konteyner ichki-qahramon-panjarasi"}>
        <div className={"ichki-qahramon-matn"}>
          <h1>
            {"Ta’lim yo‘nalishlari puxta reja va muntazam nazorat bilan olib boriladi"}
          </h1>
          <p>
            {"O‘quv dasturi boshlang‘ich bosqichdan tortib chuqurlashtirilgan fan mashg‘ulotlarigacha ketma-ket tuzilgan.\n            Har yo‘nalishda natija kuzatilib boriladi."}
          </p>
          <div className={"qator-matn"}>
            <span className={"qator-chip"}>
              {"1–4-sinflar"}
            </span>
            <span className={"qator-chip"}>
              {"Asosiy\n              fanlar"}
            </span>
            <span className={"qator-chip"}>
              {"Qo‘shimcha mashg‘ulotlar"}
            </span>
          </div>
        </div>
        <div className={"ichki-qahramon-rasm"}>
          <img src={"photos/school-11.webp"} alt={"Mahorat maktabi o‘quvchilari"} decoding={"async"} loading={"eager"} fetchPriority={"high"} />
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Asosiy yo‘nalishlar"}
            </h2>
          </div>
          <p>
            {"Har bir yo‘nalish bo‘yicha darslar izchil va bosqichma-bosqich tashkil etiladi."}
          </p>
        </div>
        <div className={"dastur-panjarasi"}>
          <article className={"dastur-karta"}>
            <strong>
              {"Matematika va mantiq"}
            </strong>
            <p>
              {"Masala yechish, tez fikrlash va asosli xulosa chiqarish ko‘nikmalari muntazam mashq qilinadi."}
            </p>
          </article>
          <article className={"dastur-karta"}>
            <strong>
              {"Ona tili va savod"}
            </strong>
            <p>
              {"Matn bilan ishlash, imlo, fikrni to‘g‘ri ifodalash va tushunib o‘qish ustida alohida ishlanadi."}
            </p>
          </article>
          <article className={"dastur-karta"}>
            <strong>
              {"Ingliz tili"}
            </strong>
            <p>
              {"Lug‘at, talaffuz, eshitib tushunish va kundalik muloqot ko‘nikmalarini birga rivojlantirishga e’tibor\n              beriladi."}
            </p>
          </article>
          <article className={"dastur-karta"}>
            <strong>
              {"Tabiiy fanlar"}
            </strong>
            <p>
              {"Kuzatish, oddiy tajriba va sabab-oqibatni tushunishga yordam beradigan mashg‘ulotlar tashkil etiladi."}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim sertifikat-bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi sertifikat-boshi"}>
          <div>
            <span className={"sarlavha-belgisi"}>
              {"Xalqaro tayyorlov"}
            </span>
            <h2>
              {"IELTS va CEFR uchun alohida tayyorlov yo‘nalishlari"}
            </h2>
          </div>
          <p>
            {"Imtihon formatiga mos darslar, daraja bo‘yicha guruhlash va muntazam mock sinovlar orqali natija barqaror oshirib boriladi."}
          </p>
        </div>
        <div className={"sertifikat-panjarasi"}>
          <article className={"sertifikat-karta sertifikat-karta--ielts"}>
            <div className={"sertifikat-karta__ust"}>
              <span className={"sertifikat-badge"}>
                {"IELTS"}
              </span>
              <h3>
                {"Listening, Reading, Writing va Speaking bir tizimda"}
              </h3>
              <p>
                {"Har bir modul bo‘yicha amaliy mashqlar, vaqtga ishlash, xatolarni tahlil qilish va individual tavsiyalar asosida tayyorlov olib boriladi."}
              </p>
            </div>
            <ul className={"sertifikat-royxat"}>
              <li>
                <i className={"fa-solid fa-check"}>

                </i>
                {" Band bo‘yicha kuchli va zaif tomonlarni aniqlash"}
              </li>
              <li>
                <i className={"fa-solid fa-check"}>

                </i>
                {" Haftalik mock test va yozma ishlar tahlili"}
              </li>
              <li>
                <i className={"fa-solid fa-check"}>

                </i>
                {" Speaking uchun real savol-javob mashqlari"}
              </li>
            </ul>
            <div className={"sertifikat-karta__past"}>
              <span>
                {"Ma’qsadli tayyorlov, vaqtli test va izchil kuzatuv."}
              </span>
              <a className={"toq-tugma"} href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
                {"IELTS guruhiga yozilish"}
              </a>
            </div>
          </article>
          <article className={"sertifikat-karta sertifikat-karta--cefr"}>
            <div className={"sertifikat-karta__ust"}>
              <span className={"sertifikat-badge sertifikat-badge--yorqin"}>
                {"CEFR"}
              </span>
              <h3>
                {"A1 dan C1 gacha darajaga mos bosqichli tayyorlov"}
              </h3>
              <p>
                {"Daraja aniqlash testi asosida guruhlash qilinadi va grammatika, lug‘at, o‘qib tushunish hamda yozish ko‘nikmalari bosqichma-bosqich mustahkamlanadi."}
              </p>
            </div>
            <ul className={"sertifikat-royxat"}>
              <li>
                <i className={"fa-solid fa-check"}>

                </i>
                {" Daraja bo‘yicha moslashtirilgan dars rejasi"}
              </li>
              <li>
                <i className={"fa-solid fa-check"}>

                </i>
                {" Test formatiga yaqin nazorat ishlari"}
              </li>
              <li>
                <i className={"fa-solid fa-check"}>

                </i>
                {" Ota-ona va o‘quvchi uchun muntazam feedback"}
              </li>
            </ul>
            <div className={"sertifikat-karta__past"}>
              <span>
                {"Daraja, nazorat va natijaga yo‘naltirilgan tayyorlov."}
              </span>
              <a className={"yorqin-tugma"} href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
                {"CEFR haqida so‘rash"}
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Haftalik o‘quv ritmi"}
            </h2>
          </div>
          <p>
            {"Mashg‘ulotlar tartibi o‘quvchi charchab qolmasligi va barqaror o‘sishi uchun muvozanatli tuzilgan."}
          </p>
        </div>
        <div className={"jadval-qobiq"}>
          <table className={"jadval"}>
            <thead>
              <tr>
                <th>
                  {"Kun"}
                </th>
                <th>
                  {"Asosiy blok"}
                </th>
                <th>
                  {"Qo‘shimcha blok"}
                </th>
                <th>
                  {"Nazorat"}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  {"Dushanba"}
                </td>
                <td>
                  {"Matematika"}
                </td>
                <td>
                  {"Ingliz tili"}
                </td>
                <td>
                  {"Qisqa test"}
                </td>
              </tr>
              <tr>
                <td>
                  {"Seshanba"}
                </td>
                <td>
                  {"Ona tili"}
                </td>
                <td>
                  {"Nutq mashqi"}
                </td>
                <td>
                  {"Og‘zaki tekshiruv"}
                </td>
              </tr>
              <tr>
                <td>
                  {"Chorshanba"}
                </td>
                <td>
                  {"Tabiiy fanlar"}
                </td>
                <td>
                  {"Mantiqiy mashqlar"}
                </td>
                <td>
                  {"Amaliy topshiriq"}
                </td>
              </tr>
              <tr>
                <td>
                  {"Payshanba"}
                </td>
                <td>
                  {"Matematika"}
                </td>
                <td>
                  {"O‘qish"}
                </td>
                <td>
                  {"Uy vazifa tahlili"}
                </td>
              </tr>
              <tr>
                <td>
                  {"Juma"}
                </td>
                <td>
                  {"Takrorlash"}
                </td>
                <td>
                  {"Loyiha ishi"}
                </td>
                <td>
                  {"Haftalik xulosa"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Natijani qanday kuzatamiz"}
            </h2>
          </div>
          <p>
            {"Har bir o‘quvchi bo‘yicha o‘zlashtirish va intizom holati muntazam ko‘rib chiqiladi."}
          </p>
        </div>
        <div className={"bosqich-panjarasi"}>
          <article className={"bosqich-karta"}>
            <strong>
              {"Kunlik qayd"}
            </strong>
            <p>
              {"Darsdagi faollik, davomat va topshiriq holati sinf kesimida qayd etiladi."}
            </p>
          </article>
          <article className={"bosqich-karta"}>
            <strong>
              {"Haftalik tahlil"}
            </strong>
            <p>
              {"Ustoz va kurator tomonidan qisqa xulosa tayyorlanib, kerakli tavsiyalar beriladi."}
            </p>
          </article>
          <article className={"bosqich-karta"}>
            <strong>
              {"Ota-ona bilan aloqa"}
            </strong>
            <p>
              {"Zarur holatlarda ota-ona bilan alohida bog‘lanilib, qo‘shimcha choralar kelishiladi."}
            </p>
          </article>
          <article className={"bosqich-karta"}>
            <strong>
              {"Keyingi bosqichga tayyorlash"}
            </strong>
            <p>
              {"Natijaga qarab o‘quvchi kuchli yoki qo‘llab-quvvatlovchi guruhga yo‘naltiriladi."}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim narx-grant-bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi narx-grant-boshi"}>
          <div>
            <span className={"sarlavha-belgisi"}>
              {"To‘lov va grant tizimi"}
            </span>
            <h2>
              {"Oylik to‘lovlar va imtihon asosidagi grantlar"}
            </h2>
          </div>
          <p>
            {"O‘quvchi natijasiga qarab qulay to‘lov va grant imkoniyatlari mavjud. Imtihondan 75% dan yuqori natija olgan o‘quvchilar grant tanlovida ishtirok etishi mumkin."}
          </p>
        </div>
        <div className={"narx-grant-panjarasi"}>
          <article className={"narx-karta narx-karta--asosiy"}>
            <div className={"narx-karta__ust"}>
              <span className={"narx-badge"}>
                {"Oylik to‘lov"}
              </span>
              <h3>
                {"Sinflar bo‘yicha oylik to‘lov"}
              </h3>
              <p>
                {"Har bir guruh uchun qulay oylik format tayyorlangan. Yakuniy summa sinf, fanlar soni va guruh turiga qarab aniqlanadi."}
              </p>
            </div>
            <div className={"narx-jadvali"}>
              <div className={"narx-satri"}>
                <div>
                  <strong>
                    {"1–4-sinflar"}
                  </strong>
                  <span>
                    {"Asosiy fanlar va moslashuv darslari"}
                  </span>
                </div>
                <b>
                  {"2 400 000 so‘m"}
                </b>
              </div>
              <div className={"narx-satri"}>
                <div>
                  <strong>
                    {"5–7-sinflar"}
                  </strong>
                  <span>
                    {"Haftalik nazorat va muntazam topshiriqlar"}
                  </span>
                </div>
                <b>
                  {"2 600 000 so‘m"}
                </b>
              </div>
              <div className={"narx-satri"}>
                <div>
                  <strong>
                    {"8–11-sinflar"}
                  </strong>
                  <span>
                    {"Qo‘shimcha mashg‘ulotlar va chuqurlashtirilgan darslar"}
                  </span>
                </div>
                <b>
                  {"2 800 000 so‘m"}
                </b>
              </div>
            </div>
            <div className={"narx-karta__past"}>
              <span>
                {"Dars jadvali va guruh turiga qarab mos paket tanlanadi."}
              </span>
              <a className={"toq-tugma grant-qabul-tugma"} href={"https://t.me/mahorat_maktabi_namangan"}>
                {"Qabulga yozilish"}
              </a>
            </div>
          </article>
          <article className={"narx-karta narx-karta--grant"}>
            <div className={"narx-karta__ust"}>
              <span className={"narx-badge narx-badge--grant"}>
                {"Grant imkoniyati"}
              </span>
              <h3>
                {"75% dan yuqori natija — grant uchun imkoniyat"}
              </h3>
              <p>
                {"Imtihondan 75% dan yuqori natija ko‘rsatgan o‘quvchilar uchun 5% dan 100% gacha grantlar ajratiladi."}
              </p>
            </div>
            <div className={"grant-tavsiflar"}>
              <div className={"grant-tavsif"}>
                <strong>
                  {"Minimal talab"}
                </strong>
                <span>
                  {"Imtihonda 75% va undan yuqori natija"}
                </span>
              </div>
              <div className={"grant-tavsif"}>
                <strong>
                  {"Grant oralig‘i"}
                </strong>
                <span>
                  {"5% dan 100% gacha chegirma"}
                </span>
              </div>
              <div className={"grant-tavsif"}>
                <strong>
                  {"Baholash mezoni"}
                </strong>
                <span>
                  {"Natija, intizom va bo‘sh grant o‘rinlari asosida"}
                </span>
              </div>
            </div>
            <div className={"grant-foizlar"} aria-label={"Grant foizlari"}>
              <span>
                {"5%"}
              </span>
              <span>
                {"15%"}
              </span>
              <span>
                {"25%"}
              </span>
              <span>
                {"50%"}
              </span>
              <span>
                {"75%"}
              </span>
              <span>
                {"100%"}
              </span>
            </div>
            <div className={"narx-karta__past narx-karta__past--ustma"}>
              <span>
                {"Grant foizi yakuniy imtihon natijasi va suhbat asosida belgilanadi."}
              </span>
              <a className={"yorqin-tugma"} href={"aloqa.html#qabul"}>
                {"Grant haqida so‘rash"}
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
  <footer className={"oyoq"}>
    <div className={"konteyner oyoq-ichki"}>
      <div className={"oyoq-panjarasi"}>
        <div className={"oyoq-ustun"}>
          <div className={"oyoq-flex"}>
            <img src={"img/mahorat-logo-no-BG.png"} alt={"Mahorat Maktabi logotipi"} decoding={"async"} />
            <p style={{"marginTop":"10px"}}>
              {"Tartibli o‘quv muhiti, natijaga yo‘naltirilgan reja va ota-ona bilan ochiq muloqotga asoslangan zamonaviy maktab sayti."}
            </p>
          </div>
          <h5>
            <span id={"first-oyoq"}>
              {"Made"}
            </span>
            <span id={"ikkinchi-oyoq"}>
              {"by"}
            </span>
            <span id={"uchinchi-oyoq"}>
              {"Students"}
            </span>
          </h5>
        </div>
        <div className={"oyoq-ustun"}>
          <strong>
            {"Sahifalar"}
          </strong>
          <ul>
            <li>
              <a href={"index.html"}>
                {"Asosiy"}
              </a>
            </li>
            <li>
              <a href={"maktab-haqida.html"}>
                {"Biz haqimizda"}
              </a>
            </li>
            <li>
              <a href={"talim.html"}>
                {"Ta’lim"}
              </a>
            </li>
          </ul>
        </div>
        <div className={"oyoq-ustun"}>
          <strong>
            {"Qo‘shimcha"}
          </strong>
          <ul>
            <li><a href="loyihalar.html">Loyihalar</a></li>
            <li>
              <a href={"yangiliklar.html"}>
                {"Yangiliklar"}
              </a>
            </li>
            <li>
              <a href={"aloqa.html"}>
                {"Aloqa"}
              </a>
            </li>
            <li>
              <a href={"aloqa.html#qabul"}>
                {"Qabul"}
              </a>
            </li>
          </ul>
        </div>
        <div className={"oyoq-ustun"}>
          <strong>
            {"Bog‘lanish"}
          </strong>
          <ul>
            <li>
              <a href={"https://www.google.com/maps/search/?api=1&query=Namangan+shahri"} target={"_blank"} rel={"noopener"}>
                <i className={"fa-solid fa-location-dot"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" Namangan shahri"}
              </a>
            </li>
            <li>
              <a href={"tel:+998954220044"}>
                <i className={"fa-solid fa-phone"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" +998 95 422 00 44"}
              </a>
            </li>
            <li>
              <a href={"mailto:info@mahoratmaktabi.uz"}>
                <i className={"fa-solid fa-envelope"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" info@mahoratmaktabi.uz"}
              </a>
            </li>
            <li>
              <a href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
                <i className={"fa-brands fa-telegram"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" Telegram orqali bog‘lanish"}
              </a>
            </li>
            <li>
              <a href={"https://www.instagram.com/mahorat_maktabi/"} target={"_blank"} rel={"noopener"}>
                <i className={"fa-brands fa-instagram"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" Instagram sahifasi"}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"oyoq-pastki"}>
        <span>
          {"© 2026 Mahorat Maktabi. Barcha huquqlar himoyalangan."}
        </span>
        <span>
          {"Mahorat — birga o‘sish sari."}
        </span>
      </div>
    </div>
  </footer>
 <Support /></>;
}
