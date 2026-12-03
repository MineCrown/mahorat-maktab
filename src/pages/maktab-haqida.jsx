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
          <li className={"faol uzun"}>
            <a href={"maktab-haqida.html"}>
              {"Biz haqimizda"}
            </a>
          </li>
          <li>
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
    <section className={"ichki-qahramon"}>
      <div className={"konteyner ichki-qahramon-panjarasi"}>
        <div className={"ichki-qahramon-matn"}>
          <h1>
            {"Maktabning yo‘li, qadriyati va kundalik ishlash uslubi"}
          </h1>
          <p>
            {"Mahorat maktabi kuchli intizom, toza muhit va o‘quvchining ichki o‘sishini birga olib borishga intiladi. Bu\n            yerda natija uzoq muddatli poydevor ustiga quriladi."}
          </p>
          <div className={"qator-matn"}>
            <span className={"qator-chip"}>
              {"Intizomli muhit"}
            </span>
            <span className={"qator-chip"}>
              {"Doimiy nazorat"}
            </span>
            <span className={"qator-chip"}>
              {"Ustoz va ota-ona hamkorligi"}
            </span>
          </div>
        </div>
        <div className={"ichki-qahramon-rasm"}>
          <img src={"photos/school-6.webp"} alt={"Maktabdagi uchrashuv"} decoding={"async"} loading={"eager"} fetchPriority={"high"} />
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Tarix va rivojlanish"}
            </h2>
          </div>
          <p>
            {"Maktab bosqichma-bosqich shakllanib, o‘quvchi soni oshgani sari sifat nazoratini ham kengaytirib bordi."}
          </p>
        </div>
        <div className={"uchlik-panjarasi"}>
          <article className={"tarix-karta"}>
            <strong>
              {"Boshlanish"}
            </strong>
            <p>
              {"Dastlab kichik guruhlar bilan yo‘lga qo‘yilgan ta’lim modeli keyinchalik barqaror tizimga aylandi."}
            </p>
          </article>
          <article className={"tarix-karta"}>
            <strong>
              {"Tizimlashuv"}
            </strong>
            <p>
              {"Dars rejasi, davomat va natija kuzatuvi yagona ichki tartib bilan yo‘lga qo‘yildi."}
            </p>
          </article>
          <article className={"tarix-karta"}>
            <strong>
              {"Bugungi holat"}
            </strong>
            <p>
              {"Hozir maktabda sinf, ustoz va ota-ona orasidagi aloqa aniq va muntazam ishlaydi."}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Pedagogik jamoa"}
            </h2>
          </div>
          <p>
            {"Jamoa bilim berish bilan cheklanmaydi; bolani ruhiy va intizomiy jihatdan ham to‘g‘ri yo‘naltiradi."}
          </p>
        </div>
        <div className={"jamoa-panjarasi"}>
          <article className={"jamoa-karta"}>
            <strong>
              {"Fan ustozlari"}
            </strong>
            <p>
              {"Har bir yo‘nalishda mavzuni sodda, tartibli va amaliy usulda tushuntira oladigan ustozlar ishlaydi."}
            </p>
          </article>
          <article className={"jamoa-karta"}>
            <strong>
              {"Kuratorlar"}
            </strong>
            <p>
              {"Davomat, intizom va ota-ona bilan aloqa masalalari bo‘yicha sinflarni bir maromda kuzatib boradi."}
            </p>
          </article>
          <article className={"jamoa-karta"}>
            <strong>
              {"Rahbarlik"}
            </strong>
            <p>
              {"Maktab boshqaruvi ta’lim sifati, xavfsizlik va umumiy muhit bir xil darajada ushlanishiga e’tibor beradi.\n            "}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Asosiy qadriyatlar"}
            </h2>
          </div>
          <p>
            {"Har bir qaror, reja va talablarda shu qadriyatlar tayanch nuqta bo‘lib turadi."}
          </p>
        </div>
        <div className={"ikkilik-panjarasi"}>
          <article className={"foydali-karta"}>
            <strong>
              {"Hurmat va mas’uliyat"}
            </strong>
            <p>
              {"O‘quvchi, ustoz va ota-ona bir-biriga hurmat bilan yondashadi. Mas’uliyat esa kundalik odat sifatida\n              shakllantiriladi."}
            </p>
          </article>
          <article className={"foydali-karta"}>
            <strong>
              {"Natijaga sodiqlik"}
            </strong>
            <p>
              {"Har bir fan va mashg‘ulot bo‘yicha maqsad aniq qo‘yiladi, keyin shu maqsad bo‘yicha barqaror ishlanadi.\n            "}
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
