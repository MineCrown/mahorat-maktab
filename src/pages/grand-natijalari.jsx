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
    <section className={"grand-hero ichki-qahramon"}>
      <div className={"konteyner grand-hero-panjarasi"}>
        <div className={"grand-hero-matn"} data-jonlanish={""}>
          <div className={"grand-breadcrumb"}>
            <a href={"yangiliklar.html"}>
              <i className={"fa-solid fa-newspaper"}>

              </i>
              {" Yangiliklar"}
            </a>
            <span>
              {"/"}
            </span>
            <strong>
              {"Grand natijalari"}
            </strong>
          </div>
          <span className={"sarlavha-belgisi"}>
            {"3-chorak grand imtihoni"}
          </span>
          <h1>
            {"Top 10 grand natijalari"}
          </h1>
          <p>
            {"Ushbu sahifada grand imtihonida eng yuqori natija ko‘rsatgan o‘quvchilar reytingi, umumiy foiz va grand darajasi tartibli jadvalda berilgan."}
          </p>
          <div className={"tugmalar-qatori grand-hero-tugmalar"}>
            <a className={"toq-tugma"} href={"#grand-jadval"}>
              <i className={"fa-solid fa-table-list"}>

              </i>
              {" Jadvalni ko‘rish"}
            </a>
            <a className={"yorqin-tugma"} href={"yangiliklar.html"}>
              <i className={"fa-solid fa-arrow-left"}>

              </i>
              {" Yangiliklarga qaytish"}
            </a>
          </div>
        </div>
        <div className={"grand-hero-karta"} data-jonlanish={""}>
          <div className={"grand-kubok"}>
            <i className={"fa-solid fa-trophy"}>

            </i>
          </div>
          <span>
            {"Eng yuqori grand"}
          </span>
          <strong>
            {"100%"}
          </strong>
          <p>
            {"1-o‘rin egasi uchun to‘liq grand ko‘rsatkichi."}
          </p>
          <div className={"grand-mini-chiziq"}>
            <span style={{"width":"100%"}}>

            </span>
          </div>
        </div>
      </div>
    </section>
    <section className={"bolim grand-stat-bolim"}>
      <div className={"konteyner grand-stat-panjarasi"}>
        <article className={"grand-stat-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-users"}>

          </i>
          <span>
            {"Ro‘yxat"}
          </span>
          <strong>
            {"Top 10"}
          </strong>
          <p>
            {"Eng yuqori natija ko‘rsatgan o‘quvchilar."}
          </p>
        </article>
        <article className={"grand-stat-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-chart-line"}>

          </i>
          <span>
            {"Eng yuqori natija"}
          </span>
          <strong>
            {"98%"}
          </strong>
          <p>
            {"Test va amaliy topshiriqlar bo‘yicha umumiy natija."}
          </p>
        </article>
        <article className={"grand-stat-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-award"}>

          </i>
          <span>
            {"Grand darajasi"}
          </span>
          <strong>
            {"100%"}
          </strong>
          <p>
            {"1-o‘rin uchun maksimal grand ulushi."}
          </p>
        </article>
        <article className={"grand-stat-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-calendar-check"}>

          </i>
          <span>
            {"Chorak"}
          </span>
          <strong>
            {"III"}
          </strong>
          <p>
            {"3-chorak yakuniy imtihon natijalari."}
          </p>
        </article>
      </div>
    </section>
    <section className={"bolim grand-jadval-bolim"} id={"grand-jadval"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <span className={"sarlavha-belgisi"}>
              {"Reyting jadvali"}
            </span>
            <h2>
              {"Grand imtihoni Top 10"}
            </h2>
          </div>
          <p>
            {"Jadvaldagi ism va foizlarni keyin admin o‘zi real natijalarga qarab o‘zgartirishi mumkin."}
          </p>
        </div>
        <div className={"grand-jadval-qobiq"}>
          <table className={"grand-jadval"} aria-label={"Grand natijalari top 10 jadvali"}>
            <thead>
              <tr>
                <th>
                  {"O‘rin"}
                </th>
                <th>
                  {"O‘quvchi"}
                </th>
                <th>
                  {"Sinf / Yo‘nalish"}
                </th>
                <th>
                  {"Natija"}
                </th>
                <th>
                  {"Grand foizi"}
                </th>
                <th>
                  {"Holat"}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className={"birinchi-orin"}>
                <td>
                  <span className={"orin-nishon oltin"}>
                    {"1"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Omina Nabiyeva"}
                  </strong>
                  <small>
                    {"Eng yuqori natija"}
                  </small>
                </td>
                <td>
                  {"9-sinf / Aniq fanlar"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"98%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"100%"}}>

                    </span>
                  </div>
                  <b>
                    {"100%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip status-yuqori"}>
                    {"To‘liq grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon kumush"}>
                    {"2"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Azizbek Karimov"}
                  </strong>
                  <small>
                    {"Yuqori reyting"}
                  </small>
                </td>
                <td>
                  {"8-sinf / Matematika"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"95%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"80%"}}>

                    </span>
                  </div>
                  <b>
                    {"80%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"80% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon bronza"}>
                    {"3"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Jasmina Tursunova"}
                  </strong>
                  <small>
                    {"Barqaror natija"}
                  </small>
                </td>
                <td>
                  {"7-sinf / Ingliz tili"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"93%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"70%"}}>

                    </span>
                  </div>
                  <b>
                    {"70%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"70% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"4"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Diyorbek Rahmonov"}
                  </strong>
                  <small>
                    {"Faol ishtirokchi"}
                  </small>
                </td>
                <td>
                  {"6-sinf / Tabiiy fanlar"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"91%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"60%"}}>

                    </span>
                  </div>
                  <b>
                    {"60%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"60% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"5"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Malika Usmonova"}
                  </strong>
                  <small>
                    {"Mustahkam bilim"}
                  </small>
                </td>
                <td>
                  {"9-sinf / Ingliz tili"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"89%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"50%"}}>

                    </span>
                  </div>
                  <b>
                    {"50%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"50% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"6"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Sardorbek Qodirov"}
                  </strong>
                  <small>
                    {"Yaxshi natija"}
                  </small>
                </td>
                <td>
                  {"8-sinf / Aniq fanlar"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"87%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"45%"}}>

                    </span>
                  </div>
                  <b>
                    {"45%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"45% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"7"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Shahzoda Islomova"}
                  </strong>
                  <small>
                    {"Yuqori intilish"}
                  </small>
                </td>
                <td>
                  {"7-sinf / Matematika"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"85%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"40%"}}>

                    </span>
                  </div>
                  <b>
                    {"40%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"40% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"8"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Bekzod Xolmatov"}
                  </strong>
                  <small>
                    {"Faol tayyorgarlik"}
                  </small>
                </td>
                <td>
                  {"6-sinf / Ingliz tili"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"83%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"35%"}}>

                    </span>
                  </div>
                  <b>
                    {"35%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"35% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"9"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Dilnoza Yo‘ldosheva"}
                  </strong>
                  <small>
                    {"Mehnatsevar o‘quvchi"}
                  </small>
                </td>
                <td>
                  {"5-sinf / Umumiy"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"81%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"30%"}}>

                    </span>
                  </div>
                  <b>
                    {"30%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"30% grand"}
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className={"orin-nishon"}>
                    {"10"}
                  </span>
                </td>
                <td>
                  <strong>
                    {"Kamron Alimuhamedov"}
                  </strong>
                  <small>
                    {"Top 10 yakuni"}
                  </small>
                </td>
                <td>
                  {"5-sinf / Umumiy"}
                </td>
                <td>
                  <span className={"foiz-belgi"}>
                    {"79%"}
                  </span>
                </td>
                <td>
                  <div className={"grand-progress"}>
                    <span style={{"width":"25%"}}>

                    </span>
                  </div>
                  <b>
                    {"25%"}
                  </b>
                </td>
                <td>
                  <span className={"status-chip"}>
                    {"25% grand"}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className={"bolim grand-izoh-bolim"}>
      <div className={"konteyner grand-izoh-panjarasi"}>
        <article className={"grand-izoh-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-circle-info"}>

          </i>
          <h3>
            {"Grand foizi nimani bildiradi?"}
          </h3>
          <p>
            {"Grand foizi o‘quvchining imtihondagi umumiy ko‘rsatkichiga qarab belgilanadigan chegirma yoki mukofot ulushini ifodalaydi."}
          </p>
        </article>
        <article className={"grand-izoh-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-pen-to-square"}>

          </i>
          <h3>
            {"Natijalarni qachon yangiladi?"}
          </h3>
          <p>
            {"Har Chorakda imtihonlar bolib otadi keyin top 10 talikni belgilab saytga qo'yiladi."}
          </p>
        </article>
        <article className={"grand-izoh-karta"} data-jonlanish={""}>
          <i className={"fa-solid fa-shield-heart"}>

          </i>
          <h3>
            {"Ota-onalar uchun qulay"}
          </h3>
          <p>
            {"Sahifa mobil, planshet va kompyuterda bir xil tartibli ochiladi. Tungi va yorug‘ mavzu ham avtomatik qo‘llab-quvvatlanadi."}
          </p>
        </article>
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
          {"Grand natijalari sahifasi yangiliklar bo‘limi uchun qo‘shildi."}
        </span>
      </div>
    </div>
  </footer>
 <Support /></>;
}
