import React, {useEffect, useRef, useState} from 'react';
import './GameProjects.css';
const games=[
 ['rain','Mahorat Rain','Tushayotgan kitob va o‘quv qurollarini tuting.','Diqqat','rain'],
 ['word','Mahorat Word','Inglizcha so‘zlarni tarjimalari bilan moslang.','Ingliz tili','word'],
 ['memory','Mahorat Memory','Kartochkalarni eslab qoling va juftliklarini toping.','Xotira','memory'],
 ['find','Mahorat Find','Sharni kuzating: u qaysi stakan ostida yashiringan?','Kuzatuvchanlik','find'],
 ['sentence','Sentence Scramble','So‘zlarni tartiblab, inglizcha gap tuzing.','Grammatika','sentence'],
 ['bird','Mahorat Bird','To‘siqlardan uchib o‘ting va rekordingizni yangilang.','Chaqqonlik','bird']
];
function GameArt({kind}){return <div className={'game-art game-art--'+kind} aria-hidden="true"><img src="/img/mahorat-logo-no-BG.png" alt="" width="76" height="88"/>{kind==='word'||kind==='sentence'?<div className="letter-tiles"><span>A</span><span>B</span><span>C</span></div>:<svg viewBox="0 0 240 100" fill="none" stroke="currentColor" strokeWidth="3">{kind==='memory'?<><rect x="30" y="12" width="52" height="72" rx="12"/><rect x="94" y="12" width="52" height="72" rx="12"/><rect x="158" y="12" width="52" height="72" rx="12"/><path d="m45 45 11 12 12-12m41 0 11 12 12-12m41 0 11 12 12-12"/></>:kind==='find'?<><path d="M35 80 43 22h35l8 58Zm65 0 8-58h35l8 58Zm65 0 8-58h35l8 58Z"/><circle cx="125" cy="86" r="7" fill="currentColor"/></>:kind==='rain'?<><path d="M50 15v16m55-25v18m60-10v17M43 44l42 8-8 32-42-8Zm65-5 45-7 7 38-45 7Zm70 15 22-5 8 35-22 5Z"/></>:<><path d="M25 76h43V42H25M172 20h43v60h-43"/><path d="M90 54q20-39 40-10l17 10-20 5q-23 24-37-5Z"/><circle cx="124" cy="47" r="2" fill="currentColor"/></>}</svg>}</div>}
export default function GameProjects(){
 const [active,setActive]=useState(null),[ready,setReady]=useState(false);
 const dialog=useRef(null),frame=useRef(null),opener=useRef(null);
 useEffect(()=>{if(!active)return;const box=dialog.current;box.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';
 const exit=e=>{if(e.origin===location.origin&&e.source===frame.current?.contentWindow&&e.data?.type==='mahorat-game:exit'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});setActive(null)}};
 window.addEventListener('message',exit);return()=>{window.removeEventListener('message',exit);box.close();document.body.style.overflow=previous;opener.current?.focus({preventScroll:true});};},[active]);
 async function close(){if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});setActive(null)}
 async function fullscreen(){try{await frame.current?.requestFullscreen()}catch{}}
 return <>
 <section className="projects-intro konteyner"><div><span className="sarlavha-belgisi">MAHORAT LAB</span><h1>O‘ynang. O‘rganing.<br/><em>Yangi natijaga erishing.</em></h1><p>Til, xotira va diqqatni mashq qilish uchun 6 ta interaktiv o‘yin. O‘zingizga yoqqanini tanlang va boshlang.</p></div><div className="projects-seal" aria-hidden="true"><img src="/img/mahorat-logo-no-BG.png" alt=""/><span>6 o‘yin · Bir olam imkoniyat</span></div></section>
 <section className="konteyner projects-section" aria-labelledby="games-title"><div className="projects-heading"><h2 id="games-title">Loyihalar va o‘yinlar</h2><span>Barchasi shu yerda</span></div><div className="projects-grid">{games.map(([id,title,description,category,kind],i)=><article className="project-card" key={id}><GameArt kind={kind}/><div className="project-copy"><span className="project-category">{String(i+1).padStart(2,'0')} / {category}</span><h3>{title}</h3><p>{description}</p><button className="project-play" onClick={e=>{opener.current=e.currentTarget;setReady(false);setActive({id,title})}}><span>O‘ynash</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 5 10 7-10 7Z"/></svg></button></div></article>)}</div></section>
 <dialog data-react-i18n="true" className="game-dialog" ref={dialog} onCancel={e=>{e.preventDefault();close()}} aria-label={active?.title||'O‘yin'}><header><button onClick={close} className="game-return"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m14 6-6 6 6 6M8 12h13"/></svg><span>Loyihalarga qaytish</span></button><strong>{active?.title}</strong><button onClick={fullscreen} aria-label="To‘liq ekran"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg></button></header>{active&&<div className="game-stage">{!ready&&<p className="game-loading" role="status">O‘yin yuklanmoqda…</p>}<iframe ref={frame} title={active.title} src={'/games/mahorat-'+active.id+'-board.html'} onLoad={()=>{setReady(true);frame.current?.contentWindow?.postMessage({type:"mahorat-rain:language",locale:document.documentElement.lang||"uz"},location.origin)}} allow="fullscreen"/></div>}</dialog>
 </>;
}

