import React from "react";
export default function Page() {
 return <>
  <main className={"admin-markaz"}>
    <section className={"admin-kirish"} id={"adminKirish"}>
      <a className={"admin-logo"} href={"index.html"}>
        <img src={"img/mahorat-logo-no-BG.png"} alt={"Mahorat Maktabi"} decoding={"async"} />
      </a>
      <span className={"admin-yorliq"}>
        <i className={"fa-solid fa-shield-halved"}>

        </i>
        {" Boshqaruv paneli"}
      </span>
      <h1>
        {"Admin panelga kirish"}
      </h1>
      <p>
        {"Saytdagi aloqa ma’lumotlarini tez va qulay almashtiring."}
      </p>
      <form id={"kirishForm"} className={"admin-forma"}>
        <label>
          {"Parol"}
          <input id={"adminParol"} type={"password"} autoComplete={"current-password"} placeholder={"Parolni kiriting"} required={true} />
        </label>
        <button type={"submit"}>
          <i className={"fa-solid fa-arrow-right-to-bracket"}>

          </i>
          {" Kirish"}
        </button>
        <div className={"admin-xabar"} id={"kirishXabar"} role={"status"}>

        </div>
      </form>
      <a className={"admin-ortga"} href={"index.html"}>
        <i className={"fa-solid fa-arrow-left"}>

        </i>
        {" Saytga qaytish"}
      </a>
    </section>
    <section className={"admin-panel"} id={"adminPanel"} hidden={true}>
      <header className={"admin-panel-boshi"}>
        <div>
          <span className={"admin-yorliq"}>
            {"Mahorat Maktabi"}
          </span>
          <h1>
            {"Sayt sozlamalari"}
          </h1>
          <p>
            {"O‘zgartirishlar shu brauzerda darhol barcha sahifalarga qo‘llanadi."}
          </p>
        </div>
        <div className={"admin-bosh-amallar"}>
          <a href={"index.html"} target={"_blank"}>
            <i className={"fa-solid fa-arrow-up-right-from-square"}>

            </i>
            {" Saytni ko‘rish"}
          </a>
          <button id={"chiqishTugma"} type={"button"}>
            <i className={"fa-solid fa-right-from-bracket"}>

            </i>
            {" Chiqish"}
          </button>
        </div>
      </header>
      <form id={"sozlamaForm"} className={"admin-sozlamalar"}>
        <div className={"admin-karta admin-karta-keng"}>
          <div className={"admin-karta-sarlavha"}>
            <i className={"fa-solid fa-address-book"}>

            </i>
            <div>
              <strong>
                {"Aloqa ma’lumotlari"}
              </strong>
              <span>
                {"Saytning aloqa sahifasi va footer qismida ko‘rinadi"}
              </span>
            </div>
          </div>
        </div>
        <label className={"admin-karta"}>
          <span>
            <i className={"fa-solid fa-phone"}>

            </i>
            {" Telefon raqami"}
          </span>
          <input name={"phone"} type={"tel"} placeholder={"+998 95 422 00 44"} required={true} />
        </label>
        <label className={"admin-karta"}>
          <span>
            <i className={"fa-solid fa-envelope"}>

            </i>
            {" Email"}
          </span>
          <input name={"email"} type={"email"} placeholder={"info@mahoratmaktabi.uz"} required={true} />
        </label>
        <label className={"admin-karta admin-karta-keng"}>
          <span>
            <i className={"fa-solid fa-location-dot"}>

            </i>
            {" Asosiy manzil"}
          </span>
          <input name={"address"} type={"text"} placeholder={"Namangan shahri"} required={true} />
        </label>
        <label className={"admin-karta"}>
          <span>
            <i className={"fa-brands fa-telegram"}>

            </i>
            {" Telegram username"}
          </span>
          <input name={"telegram"} type={"text"} placeholder={"mahorat_maktabi_namangan"} required={true} />
        </label>
        <label className={"admin-karta"}>
          <span>
            <i className={"fa-brands fa-instagram"}>

            </i>
            {" Instagram username"}
          </span>
          <input name={"instagram"} type={"text"} placeholder={"mahorat_maktabi"} required={true} />
        </label>
        <label className={"admin-karta admin-karta-keng"}>
          <span>
            <i className={"fa-solid fa-map-location-dot"}>

            </i>
            {" Google Maps havolasi"}
          </span>
          <input name={"mapUrl"} type={"url"} placeholder={"https://www.google.com/maps/..."} required={true} />
        </label>
        <label className={"admin-karta admin-karta-keng"}>
          <span>
            <i className={"fa-solid fa-clock"}>

            </i>
            {" Ish vaqti"}
          </span>
          <input name={"workHours"} type={"text"} placeholder={"Dushanba–Shanba, 08:00–18:00"} required={true} />
        </label>
        <div className={"admin-karta admin-karta-keng admin-grant-karta"}>
          <div className={"admin-karta-sarlavha"}>
            <i className={"fa-solid fa-trophy"}>

            </i>
            <div>
              <strong>
                {"Grant natijalari"}
              </strong>
              <span>
                {"Har qatorda: Ism | izoh | sinf/yo‘nalish | natija | grant foizi"}
              </span>
            </div>
          </div>
          <textarea id={"grantNatijalari"} rows={"10"} spellCheck={"false"}>

          </textarea>
          <small>
            {"Masalan: Omina Nabiyeva | Eng yuqori natija | 9-sinf / Aniq fanlar | 98 | 100"}
          </small>
        </div>
        <div className={"admin-saqlash admin-karta-keng"}>
          <button type={"submit"}>
            <i className={"fa-solid fa-floppy-disk"}>

            </i>
            {" Saqlash"}
          </button>
          <button id={"tiklashTugma"} className={"admin-ikkilamchi"} type={"button"}>
            <i className={"fa-solid fa-rotate-left"}>

            </i>
            {" Standartga qaytarish"}
          </button>
          <button id={"adminMavzu"} className={"admin-ikkilamchi"} type={"button"}>
            <i className={"fa-solid fa-moon"}>

            </i>
            {" Qora rejim"}
          </button>
          <span id={"saqlashXabar"} role={"status"}>

          </span>
        </div>
      </form>
      <aside className={"admin-eslatma"}>
        <i className={"fa-solid fa-circle-info"}>

        </i>
        <p>
          {"Bu statik sayt bo‘lgani uchun o‘zgarishlar aynan shu qurilma va brauzerda saqlanadi. Server bazasi ulanganda barcha tashrifchilar uchun umumiy boshqaruvga aylantirish mumkin."}
        </p>
      </aside>
    </section>
  </main>
 </>;
}
