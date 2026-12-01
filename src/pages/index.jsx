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
          <li className={"faol"}>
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
          <li>
            <a href={"aloqa.html"}>
              {"Aloqa"}
            </a>
          </li>
        </ul>
        <div className={"ong-amallar"}>
          <button className={"mavzu-tugma"} type={"button"} aria-label={"Tungi mavzuga o‘tish"}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
              <path d={"M20.1 14.2A8.5 8.5 0 0 1 9.8 3.9a8.9 8.9 0 1 0 10.3 10.3Z"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinejoin={"round"}>

              </path>
            </svg>
          </button>
          <a className={"aloqa-tugma"} href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
            {"Qabul"}
          </a>
        </div>
      </nav>
    </div>
  </header>
  <main className={"asosiy-qism"}>
    <section className={"qahramon"}>
      <div className={"konteyner qahramon-panjarasi"}>
        <div className={"qahramon-matn"}>
          <div className={"qahramon-badge"} data-kirish={"1"}>
            {"Namangan Mahorat maktabi uchun rasmiy sayt"}
          </div>
          <h1 data-kirish={"2"}>
            {"Farzandingiz uchun tartibli, iliq va zamon bilan hamnafas ta’lim muhiti"}
          </h1>
          <p data-kirish={"3"}>
            {"Bu maktabda bilim faqat dars bilan o‘lchanmaydi. Intizom, muloqot, ustoz bilan yaqindan\n            ishlash va natijani har hafta kuzatib borish asosiy mezon hisoblanadi."}
          </p>
          <div className={"tugmalar-qatori"} data-kirish={"4"}>
            <a className={"toq-tugma"} href={"https://t.me/mahorat_maktabi_namangan"} target={"_blank"} rel={"noopener"}>
              {"Ro‘yxatdan o‘tish"}
            </a>
            <a className={"yorqin-tugma"} href={"maktab-haqida.html"}>
              {"Maktab bilan tanishish"}
            </a>
            <a className={"xabar-tugma"} href={"talim.html"}>
              {"O‘quv yo‘nalishlari"}
            </a>
          </div>
          <div className={"qisqa-statlar"}>
            <div className={"stat-karta"}>
              <strong>
                {"500+"}
              </strong>
              <span>
                {"faol o‘quvchilar soni"}
              </span>
            </div>
            <div className={"stat-karta"}>
              <strong>
                {"80+"}
              </strong>
              <span>
                {"malakali ustozlar jamoasi"}
              </span>
            </div>
            <div className={"stat-karta"}>
              <strong>
                {"100%"}
              </strong>
              <span>
                {"ota-onalar ishonchi"}
              </span>
            </div>
          </div>
        </div>
        <div className={"qahramon-rasm"} data-kirish={"3"}>
          <img className={"asosiy-rasm"} src={"photos/school-2.webp"} alt={"Maktabning kechki ko‘rinishi"} decoding={"async"} loading={"eager"} fetchPriority={"high"} />
          <div className={"ustma-karta ustma-bir"}>
            <strong>
              {"Shinam muhit"}
            </strong>
            <span>
              {"O‘quvchi markazidagi qulay sinf xonalari"}
            </span>
          </div>
          <div className={"ustma-karta ustma-ikki"}>
            <strong>
              {"Kuzatuv tizimi"}
            </strong>
            <span>
              {"Natija, davomat va topshiriqlar bir joyda"}
            </span>
          </div>
        </div>
      </div>
    </section>
    <section className={"bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi"}>
          <div>
            <h2>
              {"Nega aynan shu maktab tanlanadi"}
            </h2>
          </div>
          <p>
            {"Asosiy ustunliklar amaliy nazorat, kuchli pedagogik jamoa va ota-ona bilan doimiy aloqaga tayangan."}
          </p>
        </div>
        <div className={"tortlik-panjarasi"}>
          <article className={"oddiy-karta"}>
            <strong>
              {"Kichik guruhlar"}
            </strong>
            <p>
              {"Har bir sinfda o‘quvchining faolligini ko‘rish va ustoz e’tiborini oshirish uchun guruhlar me’yorida\n              shakllantiriladi."}
            </p>
          </article>
          <article className={"oddiy-karta"}>
            <strong>
              {"Haftalik tahlil"}
            </strong>
            <p>
              {"Topshiriq, baho va intizom bo‘yicha qisqa tahlil shakllantirilib, ota-onaga yetkaziladi."}
            </p>
          </article>
          <article className={"oddiy-karta"}>
            <strong>
              {"Til va fan muvozanati"}
            </strong>
            <p>
              {"Asosiy fanlar bilan birga til, nutq va mantiqiy fikrlash ko‘nikmalari ham kuchaytiriladi."}
            </p>
          </article>
          <article className={"oddiy-karta"}>
            <strong>
              {"Qabul jarayoni aniq"}
            </strong>
            <p>
              {"Har bir bosqich tushunarli: suhbat, moslashtirish, guruhga biriktirish va boshlang‘ich kuzatuv."}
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
              {"Maktab muhiti va yondashuv"}
            </h2>
          </div>
          <p>
            {"Sinfxona, odob va tartib bu yerda faqat qoidalar emas, kundalik odat sifatida shakllantiriladi."}
          </p>
        </div>
        <div className={"ikkilik-panjarasi"}>
          <article className={"oddiy-karta rasmli-karta"}>
            <img src={"photos/school-5.webp"} alt={"Maktab hovlisidagi sahna"} decoding={"async"} loading={"lazy"} />
          </article>
          <article className={"oddiy-karta"}>
            <strong>
              {"Har kunlik ish tartibi"}
            </strong>
            <p>
              {"Darslar reja asosida boshlanadi, kun yakunida esa uyga vazifa va individual tavsiyalar tartib bilan\n              beriladi. O‘quvchining fikr bildirishi, savol berishi va o‘z ustida ishlashi rag‘batlantiriladi."}
            </p>
            <p className={"karta-izoh"}>
              {"Bu yondashuv bolada faqat natija emas, ichki mas’uliyat ham shakllantiradi."}
            </p>
          </article>
        </div>
      </div>
    </section>
    <section className={"bolim taqdimot-bolim"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi taqdimot-boshi"}>
          <div>
            <span className={"sarlavha-belgisi"}>
              {"Bir joyda ko‘proq ma’lumot"}
            </span>
            <h2>
              {"Asosiy bo‘limlar endi bitta chiroyli slider ichida"}
            </h2>
          </div>
        </div>
        <div className={"mazmun-slidery"} data-slider={"asosiy"} data-slider-delay={"5200"}>
          <div className={"slayder-yuqori-qator"}>
            <div className={"slayder-yorliq"}>
              {"Mahorat Maktabi bo‘limlari"}
            </div>
          </div>
          <div className={"mazmun-slidery-trek"}>
            <article className={"mazmun-slayd"}>
              <div className={"slayd-sarlavha-qismi"}>
                <div>
                  <span className={"slayd-ust-belgi"}>
                    {"01 · O‘quv yo‘nalishlari"}
                  </span>
                  <h3>
                    {"Asosiy fanlar va rivojlantiruvchi mashg‘ulotlar"}
                  </h3>
                </div>
                <p>
                  {"Maktab dasturi bolani birdan murakkab yuklama bilan emas, bosqichma-bosqich rivojlantirish tamoyili\n                  asosida tuzilgan. Har blokda nazorat, mashq va ota-ona bilan aloqa birgalikda ishlaydi."}
                </p>
              </div>
              <div className={"slayd-panjarasi uchlik-panjarasi baland-uchlik"}>
                <article className={"ustun-karta"}>
                  <strong>
                    {"Boshlang‘ich tayyorgarlik"}
                  </strong>
                  <p>
                    {"O‘qish, yozish, hisoblash, nutq va dars intizomi bo‘yicha poydevor mustahkamlanadi. O‘quvchi dars\n                    ritmiga moslashib, sinf ichida erkin qatnashishni o‘rganadi."}
                  </p>
                  <p className={"karta-izoh"}>
                    {"Kichik testlar, nutq mashqlari va uy vazifasi kuzatuvi birga olib boriladi."}
                  </p>
                </article>
                <article className={"ustun-karta"}>
                  <strong>
                    {"Asosiy fanlar"}
                  </strong>
                  <p>
                    {"Matematika, ona tili, ingliz tili va tabiiy fanlar izchil reja asosida o‘qitiladi. Har haftalik\n                    tahlil orqali qaysi mavzu kuchli, qaysi joyda qo‘shimcha yordam kerakligi aniqlanadi."}
                  </p>
                  <p className={"karta-izoh"}>
                    {"Nazariya bilan birga misol, mashq va qisqa nazorat ishlari ham beriladi."}
                  </p>
                </article>
                <article className={"ustun-karta"}>
                  <strong>
                    {"Iqtidorni rivojlantirish"}
                  </strong>
                  <p>
                    {"Qo‘shimcha mashg‘ulotlar orqali sahna nutqi, mantiqiy fikrlash va jamoada ishlash kuchaytiriladi.\n                    O‘quvchi fikrini aniq ifodalash va mustaqil ishlashga bosqichma-bosqich o‘rganadi."}
                  </p>
                  <p className={"karta-izoh"}>
                    {"Nutq, mantiq va ijodiy topshiriqlar boladagi ishonchni oshirib boradi."}
                  </p>
                </article>
              </div>
              <div className={"slayd-foyda-chiplar"}>
                <span className={"slayd-foyda-chip"}>
                  {"Haftalik qisqa tahlil"}
                </span>
                <span className={"slayd-foyda-chip"}>
                  {"Nutq va mantiq mashqlari"}
                </span>
                <span className={"slayd-foyda-chip"}>
                  {"Uy vazifa nazorati"}
                </span>
                <span className={"slayd-foyda-chip"}>
                  {"Ota-ona bilan aloqa"}
                </span>
              </div>
            </article>
            <article className={"mazmun-slayd"}>
              <div className={"slayd-sarlavha-qismi"}>
                <div>
                  <span className={"slayd-ust-belgi"}>
                    {"02 · Yangilik va e’lonlar"}
                  </span>
                  <h3>
                    {"Maktab hayotidagi muhim tadbirlar va qabul yangiliklari"}
                  </h3>
                </div>
                <p>
                  {"Ochiq eshiklar kuni, fan haftaligi va yangi qabul bosqichlari shu blok ichida ixcham va zamonaviy\n                  ko‘rinishda jamlandi."}
                </p>
              </div>
              <div className={"slayd-panjarasi yangilik-panjarasi baland-uchlik"}>
                <article className={"yangilik-karta rasmli-karta"}>
                  <img src={"photos/school-3.webp"} alt={"Bayram ishtirokchilari"} decoding={"async"} loading={"lazy"} />
                  <div className={"oddiy-karta"}>
                    <strong>
                      {"Ochiq eshiklar kuni"}
                    </strong>
                    <p>
                      {"Yangi kelayotgan ota-onalar uchun sinfxonalar, o‘quv rejalari va pedagoglar bilan tanishuv kuni\n                      tashkil etiladi."}
                    </p>
                  </div>
                </article>
                <article className={"yangilik-karta rasmli-karta"}>
                  <img src={"photos/school-7.webp"} alt={"Ijodiy ishlar ko‘rgazmasi"} decoding={"async"} loading={"lazy"} />
                  <div className={"oddiy-karta"}>
                    <strong>
                      {"Fan haftaligi"}
                    </strong>
                    <p>
                      {"Har bir yo‘nalish bo‘yicha kichik loyihalar, chiqishlar va sinf ichidagi amaliy ishlar namoyish\n                      qilinadi."}
                    </p>
                  </div>
                </article>
                <article className={"yangilik-karta rasmli-karta"}>
                  <img src={"photos/school-4.webp"} alt={"Maktab tadbiri"} decoding={"async"} loading={"lazy"} />
                  <div className={"oddiy-karta"}>
                    <strong>
                      {"Bahorgi qabul jarayoni"}
                    </strong>
                    <p>
                      {"Yangi guruhlarga qabul suhbat asosida olib boriladi. Joylar soni guruh sig‘imiga qarab\n                      cheklangan."}
                    </p>
                  </div>
                </article>
              </div>
            </article>
            <article className={"mazmun-slayd"}>
              <div className={"slayd-sarlavha-qismi"}>
                <div>
                  <span className={"slayd-ust-belgi"}>
                    {"03 · Foto lavhalar"}
                  </span>
                  <h3>
                    {"Maktab muhitidan jonli va kengroq ko‘rinishlar"}
                  </h3>
                </div>
                <p>
                  {"Rasmlar balandroq ko‘rinishda joylashtirildi va slider ichida almashib turadigan sahifa hissini\n                  beradi."}
                </p>
              </div>
              <div className={"foto-galereya-slider"} data-gallery-slider={""} data-slider-delay={"4300"}>
                <div className={"foto-galereya-track"}>
                  <article className={"foto-katta-slayd"}>
                    <div className={"foto-katta-rasm"}>
                      <img src={"photos/school-11.webp"} alt={"Mahorat maktabi o‘quvchilari"} decoding={"async"} loading={"lazy"} />
                    </div>
                    <div className={"foto-katta-matn"}>
                      <strong>
                        {"Dars jarayoni"}
                      </strong>
                      <p>
                        {"Sokin, tartibli va faol ishtirok muhitida darslar aniq reja asosida olib boriladi."}
                      </p>
                    </div>
                  </article>
                  <article className={"foto-katta-slayd"}>
                    <div className={"foto-katta-rasm"}>
                      <img src={"photos/school-8.webp"} alt={"O‘quvchilarni taqdirlash"} decoding={"async"} loading={"lazy"} />
                    </div>
                    <div className={"foto-katta-matn"}>
                      <strong>
                        {"Ichki muhit"}
                      </strong>
                      <p>
                        {"Toza, yorug‘ va qulay joylashuv o‘quvchiga o‘zini erkin va xotirjam his qilishga yordam beradi.\n                      "}
                      </p>
                    </div>
                  </article>
                  <article className={"foto-katta-slayd"}>
                    <div className={"foto-katta-rasm"}>
                      <img src={"photos/school-9.webp"} alt={"O‘quvchilar chiqishi"} decoding={"async"} loading={"lazy"} />
                    </div>
                    <div className={"foto-katta-matn"}>
                      <strong>
                        {"Yaqin ishlash"}
                      </strong>
                      <p>
                        {"Har bir o‘quvchiga alohida e’tibor berilib, ustoz va bola o‘rtasidagi aloqa mustahkam ushlab\n                        boriladi."}
                      </p>
                    </div>
                  </article>
                </div>
                <div className={"foto-galereya-pastki"}>
                  <div className={"foto-galereya-izoh"}>
                    {"Rasmlar avtomatik almashadi va tugmalar orqali ham boshqariladi."}
                  </div>
                  <div className={"foto-galereya-boshqaruv"}>
                    <button className={"slayder-tugma"} type={"button"} data-gallery-prev={""} aria-label={"Oldingi rasm"}>
                      <i className={"fa-solid fa-chevron-left"}>

                      </i>
                    </button>
                    <div className={"foto-galereya-nuqtalar"} data-gallery-dots={""}>

                    </div>
                    <button className={"slayder-tugma"} type={"button"} data-gallery-next={""} aria-label={"Keyingi rasm"}>
                      <i className={"fa-solid fa-chevron-right"}>

                      </i>
                    </button>
                  </div>
                </div>
              </div>
            </article>
            <article className={"mazmun-slayd"}>
              <div className={"slayd-sarlavha-qismi"}>
                <div>
                  <span className={"slayd-ust-belgi"}>
                    {"04 · Qabul bosqichlari"}
                  </span>
                  <h3>
                    {"Ariza topshirishdan birinchi haftagacha bo‘lgan jarayon"}
                  </h3>
                </div>
                <p>
                  {"Qabul bosqichlari endi balandroq kartalar va yakuniy chaqiruv bloki bilan bitta slaydga yig‘ildi."}
                </p>
              </div>
              <div className={"slayd-qadam-qismi"}>
                <div className={"qadam-panjarasi baland-qadam-panjarasi"}>
                  <article className={"qadam-karta"}>
                    <strong>
                      {"1. Ariza qoldirish"}
                    </strong>
                    <p>
                      {"Telefon, sayt yoki qabul orqali dastlabki murojaat qabul qilinadi."}
                    </p>
                  </article>
                  <article className={"qadam-karta"}>
                    <strong>
                      {"2. Suhbat va tanishuv"}
                    </strong>
                    <p>
                      {"O‘quvchi holati va mos guruh aniqlanadi, ota-ona bilan qisqa yo‘naltiruvchi suhbat o‘tkaziladi.\n                    "}
                    </p>
                  </article>
                  <article className={"qadam-karta"}>
                    <strong>
                      {"3. Hujjat rasmiylashuvi"}
                    </strong>
                    <p>
                      {"Kerakli ma’lumotlar to‘ldiriladi va dars boshlanish sanasi belgilanadi."}
                    </p>
                  </article>
                  <article className={"qadam-karta"}>
                    <strong>
                      {"4. Moslashuv haftasi"}
                    </strong>
                    <p>
                      {"Birinchi haftada ustoz va kurator o‘quvchining moslashuvini alohida nazorat qiladi."}
                    </p>
                  </article>
                </div>
                <div className={"qabul-karta slayd-chaqiruv-kartasi"}>
                  <strong>
                    {"Farzandingiz uchun to‘g‘ri muhitni bugun tanlang"}
                  </strong>
                  <p>
                    {"Mahorat maktabi tartib, e’tibor va real natijaga tayanadigan ta’lim muhitini taklif etadi. Qabulga\n                    yozib, bo‘sh o‘rinlar va mos sinf haqida aniq ma’lumot olishingiz mumkin."}
                  </p>
                  <div className={"tugmalar-qatori"}>
                    <a className={"toq-tugma"} href={"aloqa.html#qabul"}>
                      {"Qabulga yozilish"}
                    </a>
                    <a className={"yorqin-tugma"} href={"yangiliklar.html"}>
                      {"So‘nggi yangiliklar"}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className={"slayder-pastki-qator"}>
            <div className={"slayder-holat-matni"}>
              {"Slaydlar avtomatik almashadi, pastdagi tugmalar bilan ham boshqarishingiz\n              mumkin."}
            </div>
            <div className={"slayder-past-boshqaruv"}>
              <button className={"slayder-tugma"} type={"button"} data-slider-prev={""} aria-label={"Oldingi slayd"}>
                <i className={"fa-solid fa-chevron-left"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
              </button>
              <div className={"slayder-nuqtalar"} data-slider-dots={""}>

              </div>
              <button className={"slayder-tugma"} type={"button"} data-slider-next={""} aria-label={"Keyingi slayd"}>
                <i className={"fa-solid fa-chevron-right"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
              </button>
            </div>
          </div>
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
                {"Yo‘nalish bo‘yicha namunaviy paketlar"}
              </h3>
              <p>
                {"Har bir guruh uchun qulay oylik format tayyorlangan. Yakuniy summa sinf, fanlar soni va guruh turiga qarab aniqlanadi."}
              </p>
            </div>
            <div className={"narx-jadvali"}>
              <div className={"narx-satri"}>
                <div>
                  <strong>
                    {"Boshlang‘ich tayyorlov"}
                  </strong>
                  <span>
                    {"Asosiy fanlar va moslashuv darslari"}
                  </span>
                </div>
                <b>
                  {"2 690 000 so‘m"}
                </b>
              </div>
              <div className={"narx-satri"}>
                <div>
                  <strong>
                    {"Standart ta’lim"}
                  </strong>
                  <span>
                    {"Haftalik nazorat va muntazam topshiriqlar"}
                  </span>
                </div>
                <b>
                  {"2 890 000 so‘m"}
                </b>
              </div>
              <div className={"narx-satri"}>
                <div>
                  <strong>
                    {"Kuchaytirilgan yo‘nalish"}
                  </strong>
                  <span>
                    {"Qo‘shimcha mashg‘ulotlar va chuqurlashtirilgan darslar"}
                  </span>
                </div>
                <b>
                  {"2 190 000 so‘m"}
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
    <section className={"bolim faq-bolim faq-bolim--keng"}>
      <div className={"konteyner"}>
        <div className={"bolim-boshi faq-boshi"}>
          <div>
            <span className={"sarlavha-belgisi"}>
              {"Ko‘p so‘raladigan savollar"}
            </span>
            <h2>
              {"Ota-onalar eng ko‘p so‘raydigan savollar"}
            </h2>
          </div>
          <p>
            {"Qabul, o‘qish tartibi, oylik to‘lov va grant masalalari bo‘yicha qisqa va aniq javoblar shu yerda jamlangan."}
          </p>
        </div>
        <div className={"faq-akkordeon"} data-faq={""}>
          <article className={"faq-item"}>
            <button className={"faq-sarlavha"} type={"button"} aria-expanded={"false"}>
              <span>
                {"Sizlarning maktabingizda faqat qizlar o‘qiydimi"}
              </span>
              <span className={"faq-belgi"} aria-hidden={"true"}>
                <i className={"fa-solid fa-plus"}>

                </i>
              </span>
            </button>
            <div className={"faq-javob"} hidden={true}>
              <p>
                {"Yo‘q. Maktabimiz o‘g‘il bolalar va qizlar uchun ochilgan. Guruhlar yosh va o‘quv darajasiga qarab shakllantiriladi."}
              </p>
            </div>
          </article>
          <article className={"faq-item"}>
            <button className={"faq-sarlavha"} type={"button"} aria-expanded={"false"}>
              <span>
                {"Grant olish uchun nima qilish kerak"}
              </span>
              <span className={"faq-belgi"} aria-hidden={"true"}>
                <i className={"fa-solid fa-plus"}>

                </i>
              </span>
            </button>
            <div className={"faq-javob"} hidden={true}>
              <p>
                {"Grant tanlovida qatnashish uchun kirish imtihonida kamida 75% natija ko‘rsatish kerak. Natijaga qarab 5% dan 100% gacha grant beriladi."}
              </p>
            </div>
          </article>
          <article className={"faq-item"}>
            <button className={"faq-sarlavha"} type={"button"} aria-expanded={"false"}>
              <span>
                {"Oylik to‘lovlar qanday shaklda bo‘ladi"}
              </span>
              <span className={"faq-belgi"} aria-hidden={"true"}>
                <i className={"fa-solid fa-plus"}>

                </i>
              </span>
            </button>
            <div className={"faq-javob"} hidden={true}>
              <p>
                {"Oylik to‘lovlar yo‘nalish va guruh turiga qarab belgilanadi. Saytda namunaviy paketlar ko‘rsatilgan, aniq summa qabul jarayonida tasdiqlanadi."}
              </p>
            </div>
          </article>
          <article className={"faq-item"}>
            <button className={"faq-sarlavha"} type={"button"} aria-expanded={"false"}>
              <span>
                {"Qabul uchun qanday hujjatlar kerak bo‘ladi"}
              </span>
              <span className={"faq-belgi"} aria-hidden={"true"}>
                <i className={"fa-solid fa-plus"}>

                </i>
              </span>
            </button>
            <div className={"faq-javob"} hidden={true}>
              <p>
                {"Asosiy ma’lumotlar, o‘quvchi haqida qisqa ma’lumot va bog‘lanish raqami kerak bo‘ladi. Keyingi bosqichlar qabul bo‘limi tomonidan tushuntiriladi."}
              </p>
            </div>
          </article>
          <article className={"faq-item"}>
            <button className={"faq-sarlavha"} type={"button"} aria-expanded={"false"}>
              <span>
                {"Darsga oldindan kelib ko‘rish mumkinmi"}
              </span>
              <span className={"faq-belgi"} aria-hidden={"true"}>
                <i className={"fa-solid fa-plus"}>

                </i>
              </span>
            </button>
            <div className={"faq-javob"} hidden={true}>
              <p>
                {"Ha. Oldindan yozilish orqali maktab muhiti, dars tartibi va guruhlar bilan yaqindan tanishish mumkin."}
              </p>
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
              <a href={"tel:+998901234567"}>
                <i className={"fa-solid fa-phone"} style={{"color":"rgb(255, 133, 0)"}}>

                </i>
                {" +998 90 123 45 67"}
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
          {"Sayt maktab uslubida yangidan yig‘ildi."}
        </span>
      </div>
    </div>
  </footer>
 </>;
}
