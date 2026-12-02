import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';

export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'POST required'});
  const {parent,student,phone,grade,consent}=req.body||{};
  if(![parent,student].every(v=>typeof v==='string'&&v.trim().length>=3&&v.length<=100)||typeof phone!=='string'||!/^\+?[\d ()-]{9,20}$/.test(phone)||!Number.isInteger(Number(grade))||Number(grade)<1||Number(grade)>11||consent!=='yes')return res.status(400).json({error:'Ma’lumotlarni to‘liq va to‘g‘ri kiriting.'});
  if(!process.env.BLOB_STORE_ID&&!process.env.BLOB_READ_WRITE_TOKEN)return res.status(503).json({error:'Onlayn qabul hali ulanmoqda. Arizangiz yuborilmadi. Iltimos, maktab bilan bevosita bog‘laning.'});
  try{
    const id=randomUUID();
    await put(`applications/${id}.json`,JSON.stringify({id,parent:parent.trim(),student:student.trim(),phone,grade:Number(grade),consent:true,createdAt:new Date().toISOString()}),{access:'private',contentType:'application/json',addRandomSuffix:false});
    return res.status(200).json({ok:true,receipt:id});
  }catch{return res.status(502).json({error:'Ariza yuborilmadi. Birozdan keyin qayta urinib ko‘ring.'});}
}
