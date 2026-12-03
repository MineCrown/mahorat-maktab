import React from 'react';
import Support from '../components/Support.jsx';
import GameProjects from '../components/GameProjects.jsx';
export default function Page(){return <>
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
          <li >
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
        
          <li className="faol"><a href="loyihalar.html">Loyihalar</a></li>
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
<main className="asosiy-qism"><GameProjects /></main>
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
<Support /></>;}
