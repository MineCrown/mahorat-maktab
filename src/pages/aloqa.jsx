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
          <li>
            <a href={"yangiliklar.html"}>
              {"Yangiliklar"}
            </a>
          </li>
          <li className={"faol"}>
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
            {"Bog‘lanish, qabulga yozilish va maktabga tashrif buyurish bo‘yicha ma’lumotlar"}
          </h1>
          <p>
            {"Siz qabulga yozilish, maktab joylashuvi yoki dars tartibi bo‘yicha kerakli ma’lumotni shu sahifadan\n            topishingiz mumkin."}
          </p>
          <div className={"qator-matn"}>
            <span className={"qator-chip"}>
              {"Telefon"}
            </span>
            <span className={"qator-chip"}>
              {"Manzil"}
            </span>
            <span className={"qator-chip"}>
              {"Qabul"}
            </span>
          </div>
        </div>
        <div className={"ichki-qahramon-rasm"}>
          <img src={"photos/school-1.webp"} alt={"Maktab binosi"} decoding={"async"} loading={"eager"} fetchPriority={"high"} />
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Bog‘lanish usullari"}
            </h2>
          </div>
          <p>
            {"Telefon, tashrif va elektron aloqa orqali maktab bilan bog‘lanish mumkin."}
          </p>
        </div>
        <div className={"aloqa-panjarasi"}>
          <article className={"aloqa-karta"}>
            <strong>
              {"Telefon va messenjer"}
            </strong>
            <p>
              <a href={"tel:+998954220044"}>
                {"+998 95 422 00 44"}
              </a>
              {" raqami orqali qabul bilan bog‘lanish mumkin. Ish vaqti\n              davomida murojaatlar qabul\n              qilinadi."}
            </p>
          </article>
          <article className={"aloqa-karta"}>
            <strong>
              {"Elektron pochta"}
            </strong>
            <p>
              <a href={"mailto:info@mahoratmaktabi.uz"}>
                {"info@mahoratmaktabi.uz"}
              </a>
              {" manzili orqali yozma murojaat va\n              hujjatlarni yuborish mumkin."}
            </p>
          </article>
          <article className={"aloqa-karta"}>
            <strong>
              {"Manzil"}
            </strong>
            <p>
              <a href={"https://www.google.com/maps/search/?api=1&query=Namangan+shahri"} target={"_blank"} rel={"noopener"}>
                {"Namangan shahri"}
              </a>
              {", qulay kirish yo‘li va o‘quvchi olib kelish uchun mos hududda\n              joylashgan."}
            </p>
          </article>
          <article className={"aloqa-karta"}>
            <strong>
              {"Ish vaqti"}
            </strong>
            <p>
              {"Dushanbadan shanbagacha qabul va ma’lumot berish ishlari olib boriladi."}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim"} id={"qabul"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Qabul uchun kerakli ma’lumotlar"}
            </h2>
          </div>
          <p>
            {"Ariza topshirish jarayoni sodda bo‘lishi uchun asosiy bosqichlar oldindan ko‘rsatilgan."}
          </p>
        </div>
        <div className={"qadam-panjarasi"}>
          <article className={"qabul-karta"}>
            <strong>
              {"Ariza qoldirish"}
            </strong>
            <p>
              {"Ism, yosh, sinf va bog‘lanish raqami bilan dastlabki murojaat qoldiriladi."}
            </p>
          </article>
          <article className={"qabul-karta"}>
            <strong>
              {"Suhbat va tanishuv"}
            </strong>
            <p>
              {"O‘quvchi va ota-ona bilan qisqa uchrashuv belgilanadi, kerakli yo‘nalish aniqlanadi."}
            </p>
          </article>
          <article className={"qabul-karta"}>
            <strong>
              {"Sinov yoki kuzatuv"}
            </strong>
            <p>
              {"Ba’zi guruhlar uchun moslashtiruvchi qisqa mashg‘ulot o‘tkazilishi mumkin."}
            </p>
          </article>
          <article className={"qabul-karta"}>
            <strong>
              {"Yakuni"}
            </strong>
            <p>
              {"Bo‘sh o‘rin va guruh mosligi tasdiqlangach, dars boshlanish sanasi belgilanadi."}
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
              {"Tez-tez so‘raladigan savollar"}
            </h2>
          </div>
          <p>
            {"Qabul va ta’lim jarayoniga oid eng ko‘p beriladigan savollar qisqa javob bilan jamlangan."}
          </p>
        </div>
        <div className={"savol-panjarasi"}>
          <article className={"savol-karta"}>
            <strong>
              {"Qabul yil davomida bo‘ladimi"}
            </strong>
            <p>
              {"Asosiy qabul bosqichlari mavsum bo‘yicha yuradi, lekin bo‘sh o‘rin mavjud bo‘lsa qo‘shimcha qabullar ham\n              ochilishi mumkin."}
            </p>
          </article>
          <article className={"savol-karta"}>
            <strong>
              {"Darsga kelib ko‘rish mumkinmi"}
            </strong>
            <p>
              {"Oldindan yozilish orqali maktab muhiti va ayrim mashg‘ulotlar bilan yaqindan tanishish imkoni beriladi.\n            "}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim filial-manzillari"} id={"filiallar"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi filial-bosh"}>
          <div>
            <span className={"filial-bosh__yorliq"}>
              {"Filiallar manzili"}
            </span>
            <div className={"texth2"}>
              <h2>
                {"1-filial va 2-filial joylashuvi"}
              </h2>
            </div>
          </div>
        </div>
        <div className={"filial-panjarasi"}>
          <article className={"filial-karta"}>
            <div className={"filial-karta__ust"}>
              <span className={"filial-chip"}>
                {"1-FILIAL"}
              </span>
              <h3>
                {"Asosiy filial"}
              </h3>
              <p>
                {"Namangan, Iqro IT-MED School yaqinidagi filial. Qabul va ma’lumot olish uchun qulay joylashuv."}
              </p>
              <div className={"filial-amallar"}>
                <a href={"https://www.google.com/maps/search/?api=1&query=Namangan%2C%20Iqro%20IT-MED%20School"} target={"_blank"} rel={"noopener"}>
                  {"Xaritada ochish"}
                </a>
                <a href={"tel:+998954220044"}>
                  {"Qo‘ng‘iroq qilish"}
                </a>
              </div>
            </div>
            <div className={"filial-xarita"}>
              <iframe title={"1-filial xaritasi"} style={{"borderTopWidth":"0px","borderRightWidth":"0px","borderBottomWidth":"0px","borderLeftWidth":"0px","borderTopStyle":"none","borderRightStyle":"none","borderBottomStyle":"none","borderLeftStyle":"none","borderTopColor":"currentcolor","borderRightColor":"currentcolor","borderBottomColor":"currentcolor","borderLeftColor":"currentcolor","borderImageSource":"none","borderImageSlice":"100%","borderImageWidth":"1","borderImageOutset":"0","borderImageRepeat":"stretch"}} allowFullScreen={true} loading={"lazy"} referrerPolicy={"no-referrer-when-downgrade"} src={"https://www.google.com/maps/embed/v1/place?q=Namangan%2C%20Iqro%20IT-MED%20School&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"}>

              </iframe>
            </div>
          </article>
          <article className={"filial-karta"}>
            <div className={"filial-karta__ust"}>
              <span className={"filial-chip"}>
                {"2-FILIAL"}
              </span>
              <h3>
                {"Qo‘shimcha filial"}
              </h3>
              <p>
                {"Namangandagi ikkinchi filial joylashuvi. Tashrifdan oldin telefon orqali bog‘lanib, sizga mos manzilni aniqlashingiz mumkin."}
              </p>
              <div className={"filial-amallar"}>
                <a href={"https://www.google.com/maps/search/?api=1&query=41%C2%B000%2724.4%22N%2071%C2%B041%2740.8%22E"} target={"_blank"} rel={"noopener"}>
                  {"Xaritada ochish"}
                </a>
                <a href={"tel:+998954220044"}>
                  {"Qo‘ng‘iroq qilish"}
                </a>
              </div>
            </div>
            <div className={"filial-xarita"}>
              <iframe title={"2-filial xaritasi"} style={{"borderTopWidth":"0px","borderRightWidth":"0px","borderBottomWidth":"0px","borderLeftWidth":"0px","borderTopStyle":"none","borderRightStyle":"none","borderBottomStyle":"none","borderLeftStyle":"none","borderTopColor":"currentcolor","borderRightColor":"currentcolor","borderBottomColor":"currentcolor","borderLeftColor":"currentcolor","borderImageSource":"none","borderImageSlice":"100%","borderImageWidth":"1","borderImageOutset":"0","borderImageRepeat":"stretch"}} allowFullScreen={true} loading={"lazy"} referrerPolicy={"no-referrer-when-downgrade"} src={"https://www.google.com/maps/embed/v1/place?q=41%C2%B000'24.4%22N%2071%C2%B041'40.8%22E&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"}>

              </iframe>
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
