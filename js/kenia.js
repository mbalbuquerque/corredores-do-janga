'use strict';
(()=>{
const $=s=>document.querySelector(s), chat=$('#chat'), log=$('#messages'), input=$('#question'), toggle=$('#chatToggle'), typing=$('#typing');
const key='ecj-kenia-v2-history', welcome='Olá, atleta! 🧡💙 Sou a Kênia, assistente virtual dos Corredores do Janga. Posso ajudar com treinos, parceiros, contatos, pace e dicas gerais de corrida.';
let history=[], pending=null;
function save(){try{localStorage.setItem(key,JSON.stringify(history.slice(-40)));}catch{}}
function render(entry){const row=document.createElement('div');row.className='kenia-row'+(entry.user?' is-user':'');if(!entry.user){const img=document.createElement('img');img.src='assets/kenia.webp';img.alt='';row.append(img);}const b=document.createElement('div');b.className='kenia-bubble';b.textContent=entry.text;for(const item of entry.links||[]){if(!/^(https:\/\/|#[\w-]+$)/.test(item.url))continue;const a=document.createElement('a');a.href=item.url;a.textContent=item.label;if(item.url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}else a.onclick=()=>open(false);b.append(a);}row.append(b);log.append(row);log.scrollTop=log.scrollHeight;}
function add(entry){history.push(entry);history=history.slice(-40);render(entry);while(log.children.length>40)log.firstElementChild.remove();save();}
try{const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored))history=stored.filter(x=>x&&typeof x.text==='string'&&Array.isArray(x.links)).slice(-40);}catch{}
if(history.length)history.forEach(render);else add({text:welcome,links:[]});
function open(value){chat.hidden=!value;toggle.setAttribute('aria-expanded',String(value));if(value){input.focus();log.scrollTop=log.scrollHeight;}else toggle.focus();}
function ask(q){q=q.trim().slice(0,500);if(!q||pending!==null)return;add({text:q,user:true,links:[]});typing.hidden=false;pending=setTimeout(()=>{pending=null;typing.hidden=true;add(window.KeniaEngine.answer(q,window.ECJ));},350);}
for(const q of ['Horários dos treinos','Como participar?','Eventos e desafios','Calcular pace','Fortalecimento','Hidratação','Parceiros','Redes sociais','Contato']){const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>ask(q);$('#quick').append(b);}
toggle.onclick=()=>open(chat.hidden);$('#closeChat').onclick=()=>open(false);$('#clearChat').onclick=()=>{clearTimeout(pending);pending=null;typing.hidden=true;history=[];log.replaceChildren();add({text:welcome,links:[]});};$('#chatForm').onsubmit=e=>{e.preventDefault();if(pending!==null)return;ask(input.value);input.value='';};chat.addEventListener('keydown',e=>{if(e.key==='Escape')open(false);});
})();
