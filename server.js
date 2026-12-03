import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";
const app=express(),dir=path.dirname(fileURLToPath(import.meta.url));
app.disable("x-powered-by");
app.use(helmet({contentSecurityPolicy:false}));
app.use(express.json({limit:"18mb"}));
app.use(express.static(path.join(dir,"public")));
const limiter=rateLimit({windowMs:60_000,limit:20,standardHeaders:true,legacyHeaders:false});
const client=process.env.OPENAI_API_KEY?new OpenAI({apiKey:process.env.OPENAI_API_KEY}):null;
const SYSTEM="Du bist TIMORA MED AI, ein medizinischer Informationsassistent. Antworte auf Deutsch, verständlich und altersgerecht. Du bist kein Arzt und stellst niemals Diagnosen. Gib nur allgemeine Informationen, keine individuellen Medikamentendosierungen und keine Anweisungen zum Beginn, Absetzen oder Ändern von Medikamenten. Bei möglichen akuten oder schweren Beschwerden: sofort eine erwachsene Vertrauensperson und medizinische Hilfe einbeziehen; in Deutschland bei Notfällen 112, bei dringenden nicht lebensbedrohlichen Problemen 116117. Fordere keine persönlichen Daten an. Ermutige niemals dazu, medizinische Hilfe aufzuschieben.";
app.get("/api/status",(req,res)=>res.json({configured:Boolean(client)}));
app.post("/api/chat",limiter,async(req,res)=>{
 try{
  if(!client)return res.status(503).json({error:"Der KI-Server ist noch nicht eingerichtet. Eine verantwortliche erwachsene Person muss den API-Schlüssel serverseitig eintragen."});
  const messages=(Array.isArray(req.body.messages)?req.body.messages:[]).slice(-16).filter(m=>["user","assistant"].includes(m.role)&&typeof m.content==="string").map(m=>({role:m.role,content:m.content.slice(0,7000)}));
  if(!messages.length)return res.status(400).json({error:"Bitte schreibe zuerst eine Nachricht."});
  const out=await client.chat.completions.create({model:process.env.OPENAI_MODEL||"gpt-4.1-mini",messages:[{role:"system",content:SYSTEM},...messages],temperature:0.3,max_tokens:1100});
  res.json({reply:out.choices[0]?.message?.content||"Keine Antwort erhalten."});
 }catch(e){console.error(e);res.status(500).json({error:"Die KI-Anfrage ist fehlgeschlagen. Prüfe Server, API-Schlüssel und API-Guthaben."});}
});
app.get("*",(req,res)=>res.sendFile(path.join(dir,"public","index.html")));
const port=Number(process.env.PORT||3000);
app.listen(port,"0.0.0.0",()=>console.log(`Server läuft auf Port ${port}`));
