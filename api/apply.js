export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'POST required'});
  const {parent,student,phone,grade,consent}=req.body||{};
  if(![parent,student].every(v=>typeof v==='string'&&v.trim().length>=3&&v.length<=100)||typeof phone!=='string'||!/^\+?[\d ()-]{9,20}$/.test(phone)||!Number.isInteger(Number(grade))||Number(grade)<1||Number(grade)>11||consent!=='yes')return res.status(400).json({error:'Ma’lumotlarni to‘liq va to‘g‘ri kiriting.'});
  if(!process.env.MAHORAT_TELEGRAM_TOKEN||!process.env.MAHORAT_TELEGRAM_CHAT)return res.status(503).json({error:'Onlayn qabul hali ulanmoqda. Arizangiz yuborilmadi. Iltimos, maktab bilan bevosita bog‘laning.'});
  try{
    const response=await fetch(`https://api.telegram.org/bot${process.env.MAHORAT_TELEGRAM_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),body:JSON.stringify({chat_id:process.env.MAHORAT_TELEGRAM_CHAT,text:`MAHORAT — yangi ariza\nOta-ona: ${parent.trim()}\nO‘quvchi: ${student.trim()}\nTelefon: ${phone}\nSinf: ${grade}`})});
    const result=await response.json();if(!response.ok||!result.ok)throw Error();return res.status(200).json({ok:true});
  }catch{return res.status(502).json({error:'Ariza yuborilmadi. Birozdan keyin qayta urinib ko‘ring.'});}
}
