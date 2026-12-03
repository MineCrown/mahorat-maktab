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
          <li>
            <a href={"talim.html"}>
              {"Ta’lim"}
            </a>
          </li>
          <li className={"faol"}>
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
    <section className={"ichki-qahramon"}>
      <div className={"konteyner ichki-qahramon-panjarasi"}>
        <div className={"ichki-qahramon-matn"}>
          <h1>
            {"Maktab hayotidagi muhim voqealar, qabul yangiliklari va e’lonlar"}
          </h1>
          <p>
            {"Uchrashuvlar, ochiq eshiklar kuni, fan haftaligi va qabul jarayoniga oid ma’lumotlar shu sahifada bir joyga\n            jamlangan."}
          </p>
          <div className={"qator-matn"}>
            <span className={"qator-chip"}>
              {"E’lonlar"}
            </span>
            <span className={"qator-chip"}>
              {"Tadbirlar"}
            </span>
            <span className={"qator-chip"}>
              {"Qabul yangilanishi"}
            </span>
          </div>
        </div>
        <div className={"ichki-qahramon-rasm"}>
          <img src={"photos/school-9.webp"} alt={"O‘quvchilar chiqishi"} decoding={"async"} loading={"eager"} fetchPriority={"high"} />
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"So‘nggi e’lonlar"}
            </h2>
          </div>
          <p>
            {"Bu yerda eng muhim va tezkor yangilanishlar joylashtiriladi."}
          </p>
        </div>
        <div className={"yangilik-panjarasi"}>
          <article className={"yangilik-karta rasmli-karta"}>
            <img src={"photos/school-1.webp"} alt={"Maktab binosi"} decoding={"async"} loading={"lazy"} />
            <div className={"oddiy-karta"}>
              <strong>
                {"Bahorgi qabul ochildi"}
              </strong>
              <p>
                {"Yangi guruhlarga arizalar qabul qilinmoqda. Suhbat va mos guruh tanlovi oldindan yozilish asosida\n                amalga oshiriladi."}
              </p>
            </div>
          </article>
          <article className={"yangilik-karta rasmli-karta"}>
            <img src={"photos/school-6.webp"} alt={"Maktabdagi uchrashuv"} decoding={"async"} loading={"lazy"} />
            <div className={"oddiy-karta"}>
              <strong>
                {"Ota-onalar uchrashuvi"}
              </strong>
              <p>
                {"O‘quv reja, davomat va natija tahlili bo‘yicha umumiy uchrashuv kelasi hafta rejalashtirilgan."}
              </p>
            </div>
          </article>
          <article className={"yangilik-karta rasmli-karta"}>
            <img src={"photos/school-8.webp"} alt={"O‘quvchilarni taqdirlash"} decoding={"async"} loading={"lazy"} />
            <div className={"oddiy-karta"}>
              <strong>
                {"Fan haftaligi boshlanadi"}
              </strong>
              <p>
                {"O‘quvchilar kichik taqdimot va amaliy ishlar bilan o‘z bilimlarini namoyish etadilar."}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim maxsus-yangilik-bolim"}>
      <div className={"konteyner"}>
        <div className={"yangilik-keng-karta"}>
          <div className={"yangilik-keng-karta__matn"}>
            <span className={"sarlavha-belgisi"}>
              {"So‘nggi katta yangilik"}
            </span>
            <h2>
              {"Bizda 1-chorak Grand Imtihoni bo‘lib o‘tdi"}
            </h2>
            <p>
              {"Grand Imtihon davomida o‘quvchilar o‘z bilimini sinovdan o‘tkazdi, ustozlar esa natijalarni yo‘nalishlar\n              bo‘yicha tahlil qilishni boshladi. Imtihon jarayonida intizom, vaqtga ishlash va mavzularni mustahkamlash\n              darajasi alohida kuzatildi."}
            </p>
            <p>
              {"Grand imtihonining eng yuqori natijalari alohida sahifaga joylandi. U yerda Top 10 o‘quvchi,\n              umumiy foiz ko‘rsatkichi va grand darajasini jadval ko‘rinishida ko‘rish mumkin."}
            </p>
            <div className={"yangilik-chiplar"}>
              <span>
                {"Grand Imtihon"}
              </span>
              <span>
                {"1-chorak tahlili"}
              </span>
              <span>
                {"Top 10 natija"}
              </span>
              <span>
                {"Grand foizi"}
              </span>
            </div>
            <div className={"yangilik-cta-qator"}>
              <a className={"toq-tugma"} href={"grand-natijalari.html"}>
                <i className={"fa-solid fa-ranking-star"}>

                </i>
                {" Grand natijalarini ko‘rish"}
              </a>
              <a className={"yorqin-tugma"} href={"#tadbirlar-taqvimi"}>
                <i className={"fa-solid fa-calendar-days"}>

                </i>
                {" Tadbirlar jadvali"}
              </a>
            </div>
          </div>
          <div className={"yangilik-keng-karta__yon"}>
            <article className={"yangilik-qisqa-karta"}>
              <strong>
                {"Nimalar baholandi"}
              </strong>
              <p>
                {"Asosiy mavzular bo‘yicha bilim darajasi, test bilan ishlash tezligi va mustaqil fikrlash ko‘nikmalari\n                tahlil qilindi."}
              </p>
            </article>
            <article className={"yangilik-qisqa-karta"}>
              <strong>
                {"Keyingi bosqich"}
              </strong>
              <p>
                {"Natijaga qarab qo‘shimcha mashg‘ulotlar, tavsiya etilgan yo‘nalishlar va kuchaytirilgan guruhlar\n                shakllantiriladi."}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className={"bolim"} id={"tadbirlar-taqvimi"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Tadbirlar taqvimi"}
            </h2>
          </div>
          <p>
            {"Kelgusi haftalar va oylar davomida bo‘lib o‘tadigan asosiy tadbirlar jadvali."}
          </p>
        </div>
        <div className={"jadval-qobiq"}>
          <table className={"jadval"}>
            <thead>
              <tr>
                <th>
                  {"Sana"}
                </th>
                <th>
                  {"Tadbir"}
                </th>
                <th>
                  {"Ishtirokchilar"}
                </th>
                <th>
                  {"Izoh"}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  {"--"}
                </td>
                <td>
                  {"Ochiq eshiklar kuni"}
                </td>
                <td>
                  {"Ota-onalar va mehmonlar"}
                </td>
                <td>
                  {"Sinf va ustozlar bilan tanishuv"}
                </td>
              </tr>
              <tr>
                <td>
                  {"--"}
                </td>
                <td>
                  {"Fan haftaligi"}
                </td>
                <td>
                  {"5–9-sinflar"}
                </td>
                <td>
                  {"Loyiha va chiqishlar"}
                </td>
              </tr>
              <tr>
                <td>
                  {"--"}
                </td>
                <td>
                  {"Natija uchrashuvi"}
                </td>
                <td>
                  {"Kuratorlar va ota-onalar"}
                </td>
                <td>
                  {"Haftalik tahlillar bo‘yicha suhbat"}
                </td>
              </tr>
              <tr>
                <td>
                  {"--"}
                </td>
                <td>
                  {"Yozgi qabul taqdimoti"}
                </td>
                <td>
                  {"Yangi murojaatchilar"}
                </td>
                <td>
                  {"Qabul bilan uchrashuv"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className={"bolim ilova-bolim"}>
      <div className={"konteyner ilova-bolim-panjarasi"}>
        <div className={"ilova-qobiq ilova-qobiq--teskari"}>
          <div className={"ilova-media"}>
            <div className={"ilova-telefonlar"}>
              <div className={"ilova-telefon-karta ilova-telefon-karta--yakka"}>
                <div className={"ilova-telefon-ramka"}>
                  <img src={"img/unnamed-removebg-preview.png"} alt={"Mahorat School ilovasi"} decoding={"async"} loading={"lazy"} />
                </div>
                <a className={"toq-tugma ilova-telefon-tugma"} href={"https://play.google.com/store/apps/details?id=uz.unical.mahoratschool.parent&hl=uz"} target={"_blank"} rel={"noopener"}>
                  {"Yuklab olish"}
                </a>
              </div>
            </div>
          </div>
          <div className={"ilova-matn"}>
            <span className={"sarlavha-belgisi"}>
              {"Maktab ilovasi"}
            </span>
            <h2>
              {"Bizda ilova ham bor"}
            </h2>
            <p>
              {"Ilova orqali ota-onalar va o‘quvchilar muhim ma’lumotlarni bir joyda ko‘rib borishlari mumkin. Kundalik\n              nazorat, tezkor xabarlar va o‘quv jarayoniga oid qulayliklar ilova ichida jamlangan."}
            </p>
            <p>
              <strong>
                {"Apple App Store"}
              </strong>
              {" yoki "}
              <strong>
                {"Play Market"}
              </strong>
              {" orqali "}
              <strong>
                {"Mahorat School"}
              </strong>
              {"\n              deb qidirsangiz, ilovani topishingiz mumkin."}
            </p>
            <div className={"ilova-royxat"}>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Baholarni tez va qulay ko‘rish"}
                </span>
              </div>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Davomat va dars holatini\n                  kuzatish"}
                </span>
              </div>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Uy vazifalari va e’lonlardan boxabar\n                  bo‘lish"}
                </span>
              </div>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Maktab bilan tezkor aloqa\n                  qilish"}
                </span>
              </div>
            </div>
            <div className={"tugmalar-qatori ilova-tugmalar"}>
              <a className={"toq-tugma"} href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
                {"Ilova\n                haqida so‘rash"}
              </a>
              <a className={"yorqin-tugma"} href={"https://play.google.com/store/apps/details?id=uz.unical.mahoratschool.parent&hl=uz"} target={"_blank"} rel={"noopener"}>
                {"Play Marketga o‘tish"}
              </a>
            </div>
          </div>
        </div>
        <div className={"ilova-qobiq"}>
          <div className={"ilova-media"}>
            <div className={"ilova-telefonlar"}>
              <div className={"ilova-telefon-karta ilova-telefon-karta--yakka"}>
                <div className={"ilova-telefon-ramka"}>
                  <img src={"img/unnamed-removebg-preview.png"} alt={"Mahorat School ilovasi"} decoding={"async"} loading={"lazy"} />
                </div>
                <a className={"toq-tugma ilova-telefon-tugma"} href={"https://play.google.com/store/apps/details?id=uz.unical.mahoratschool.teacher"} target={"_blank"} rel={"noopener"}>
                  {"Yuklab olish"}
                </a>
              </div>
            </div>
          </div>
          <div className={"ilova-matn"}>
            <span className={"sarlavha-belgisi"}>
              {"Ustozlar va nazorat"}
            </span>
            <h2>
              {"Malakali ustozlar bilan yaqin aloqa"}
            </h2>
            <p>
              {"Mahorat School ilovasi orqali ota-onalar va o‘quvchilar ustozlar bilan yanada qulay va tezkor\n              bog‘lanishlari mumkin. Dars jarayoni, topshiriqlar va izohlar bir joyda ko‘rinadi."}
            </p>
            <p>
              {"Ilova ichida ustozlar tomonidan berilgan muhim eslatmalar, darsga oid ko‘rsatmalar va o‘quvchining\n              kundalik holati qulay tarzda kuzatib boriladi."}
            </p>
            <div className={"ilova-royxat"}>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Ustoz izoh va tavsiyalarini\n                  ko‘rish"}
                </span>
              </div>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Dars jarayonini kuzatib borish"}
                </span>
              </div>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"Topshiriq va eslatmalarni\n                  olish"}
                </span>
              </div>
              <div className={"ilova-royxat-item"}>
                <i className={"fa-solid fa-star"}>

                </i>
                <span>
                  {"O‘quvchi faolligini nazorat\n                  qilish"}
                </span>
              </div>
            </div>
            <div className={"tugmalar-qatori ilova-tugmalar"}>
              <a className={"toq-tugma"} href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
                {"Ustozlar\n                haqida so‘rash"}
              </a>
              <a className={"yorqin-tugma"} href={"https://play.google.com/store/apps/details?id=uz.unical.mahoratschool.teacher"} target={"_blank"} rel={"noopener"}>
                {"Ilovani ochish"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Eslatmalar"}
            </h2>
          </div>
          <p>
            {"Maktab tadbirlarida qatnashish va ariza topshirishda e’tibor qilinadigan qisqa eslatmalar."}
          </p>
        </div>
        <div className={"savol-panjarasi"}>
          <article className={"savol-karta"}>
            <strong>
              {"Oldindan yozilish tavsiya qilinadi"}
            </strong>
            <p>
              {"Qabul va uchrashuvlar uchun oldindan murojaat qoldirilsa, navbat ancha qulay tashkil qilinadi."}
            </p>
          </article>
          <article className={"savol-karta"}>
            <strong>
              {"Hujjatlarni tayyorlab kelish kerak"}
            </strong>
            <p>
              {"Ba’zi uchrashuvlarda boshlang‘ich ma’lumotlar va o‘quvchi haqidagi qisqa ma’lumot talab qilinadi."}
            </p>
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
              {"Tartibli o‘quv muhiti, natijaga yo‘naltirilgan reja va ota-ona bilan ochiq\n              muloqotga asoslangan zamonaviy maktab sayti."}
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
                {" Namangan\n                shahri"}
              </a>
            </li>
            <li>
              <a href={"tel:+998954220044"}>
                <i className={"fa-solid fa-phone"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" +998 90\n                123 45 67"}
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
