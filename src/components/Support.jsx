import React, {useEffect, useRef, useState} from 'react';
import Icon from './Icon.jsx';

export default function Support() {
  const [panel,setPanel]=useState(null), [busy,setBusy]=useState(false), [error,setError]=useState('');
  const [messages,setMessages]=useState([]), [question,setQuestion]=useState(''), [sent,setSent]=useState(false);
  const dialog=useRef(null), opener=useRef(null);
  useEffect(()=>{
    function open(event){const link=event.target.closest('a,button'); if(link && /^(Ariza topshirish|Ariza qoldirish|Qabulga yozilish|Onlayn ariza|Ro‘yxatdan o‘tish|Qabul)$/i.test(link.textContent.trim())) {event.preventDefault();opener.current=link;setPanel('apply');}}
    document.addEventListener('click',open);return()=>document.removeEventListener('click',open);
  },[]);
  useEffect(()=>{if(panel){setError('');dialog.current?.showModal();}else if(dialog.current?.open){dialog.current.close();opener.current?.focus();}},[panel]);
  async function chat(e){e.preventDefault();if(busy||!question.trim())return;const text=question.trim();setQuestion('');setBusy(true);setError('');setMessages(m=>[...m,{who:'user',text}]);
    try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text})});const data=await r.json();if(!r.ok)throw Error(data.error||'Javob olinmadi.');setMessages(m=>[...m,{who:'assistant',text:data.answer}]);}catch(e){setError(e.message);}finally{setBusy(false);}}
  async function apply(e){e.preventDefault();setBusy(true);setError('');const data=Object.fromEntries(new FormData(e.currentTarget));
    try{const r=await fetch('/api/apply',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await r.json();if(!r.ok)throw Error(result.error||'Ariza yuborilmadi.');setSent(result.receipt);}catch(e){setError(e.message);}finally{setBusy(false);}}
  return <div data-react-i18n="true" className="support-root">
    <div className="support-launchers"><button type="button" className="apply-launch" onClick={e=>{opener.current=e.currentTarget;setPanel('apply');}}><Icon name="document"/>Ariza topshirish</button><button type="button" className="ai-launch" onClick={e=>{opener.current=e.currentTarget;setPanel('chat');}}><Icon name="robot"/>Mahorat AI</button></div>
    <dialog ref={dialog} className="support-dialog" onCancel={()=>setPanel(null)} onClick={e=>{if(e.target===e.currentTarget)setPanel(null);}} aria-labelledby="support-title">
      <header><div><span className="support-eyebrow">MAHORAT IT–MED SCHOOL</span><h2 id="support-title">{panel==='chat'?'Mahorat AI':'Onlayn ariza'}</h2></div><button type="button" aria-label="Yopish" onClick={()=>setPanel(null)}><Icon name="close"/></button></header>
      {panel==='chat'?<><div className="chat-messages" role="log" aria-live="polite"><p className="chat-welcome">Assalomu alaykum! Maktab va ta’lim haqida savolingizni yozing.</p>{messages.map((m,i)=><p key={i} className={'chat-message '+m.who}>{m.text}</p>)}{busy&&<p>Javob tayyorlanmoqda…</p>}</div><form onSubmit={chat} className="chat-form"><label className="sr-only" htmlFor="ai-question">Savolingiz</label><input id="ai-question" maxLength={1500} value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Masalan, ta’lim narxlari qancha?" required/><button disabled={busy} aria-label="Yuborish">↑</button></form><small>AI javoblarini muhim qaror oldidan maktab bilan aniqlashtiring.</small></>:sent?<div className="apply-success" role="status"><code>{sent}</code><h3>Arizangiz qabul qilindi.</h3><p>Maktab vakili ko‘rsatgan telefoningiz orqali bog‘lanadi.</p></div>:<form className="application-form" onSubmit={apply}><p>Ma’lumotlarni qoldiring — qabul bo‘yicha siz bilan bog‘lanish uchun.</p><label>Ota-ona ism-familiyasi<input name="parent" autoComplete="name" required minLength={3} maxLength={100}/></label><label>Telefon raqami<input name="phone" type="tel" autoComplete="tel" placeholder="+998 90 123 45 67" required pattern="[+0-9 ()-]{9,20}"/></label><label>O‘quvchi ism-familiyasi<input name="student" required minLength={3} maxLength={100}/></label><label>Sinf<select name="grade" required><option value="">Sinfni tanlang</option>{Array.from({length:11},(_,i)=><option key={i} value={i+1}>{i+1}-sinf</option>)}</select></label><label className="consent"><input type="checkbox" name="consent" value="yes" required/>Arizam bo‘yicha bog‘lanish uchun ma’lumotlarimni maktabga yuborishga roziman.</label><button className="form-submit" disabled={busy}>{busy?'Yuborilmoqda…':'Arizani yuborish ↗'}</button></form>}
      {error&&<p className="support-error" role="alert">{error}</p>}
    </dialog>
  </div>;
}

