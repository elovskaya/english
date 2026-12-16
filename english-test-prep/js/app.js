// Units 5–6 test prep – page logic
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mark=(s,t)=>s.replace(/\{\{(.+?)\}\}/g,(m,p)=>`<span class="ph"${t?` data-t="${esc(t)}"`:''}>${p}</span>`);

// ---- lookup
function look1(w){if(G[w])return G[w];const c=[];const L=w.length;
 if(w.endsWith("'s"))c.push(w.slice(0,-2));
 if(w.endsWith('ies'))c.push(w.slice(0,-3)+'y');if(w.endsWith('es'))c.push(w.slice(0,-2));if(w.endsWith('s'))c.push(w.slice(0,-1));
 if(w.endsWith('ied'))c.push(w.slice(0,-3)+'y');if(w.endsWith('ed')){c.push(w.slice(0,-2),w.slice(0,-1));if(w[L-3]===w[L-4])c.push(w.slice(0,-3));}
 if(w.endsWith('ing')){c.push(w.slice(0,-3),w.slice(0,-3)+'e');if(w[L-4]===w[L-5])c.push(w.slice(0,-4));}
 if(w.endsWith('ily'))c.push(w.slice(0,-3)+'y');if(w.endsWith('ly'))c.push(w.slice(0,-2));
 if(w.endsWith('er'))c.push(w.slice(0,-2),w.slice(0,-1));if(w.endsWith('est'))c.push(w.slice(0,-3),w.slice(0,-2));
 for(const x of c)if(G[x])return G[x];return null}
function look(w){w=w.toLowerCase().replace(/’/g,"'").replace(/^'+|'+$/g,'');if(G[w])return G[w];
 const p=w.split('-');if(p.length>1&&p.every(look1))return p.map(look1).join(' – ');return look1(w)}

// ---- vocab
let vh='';for(const g of VOCAB){vh+=`<div class="unit">${esc(g.u)}</div><table class="vt stack"><thead><tr><th>Word</th><th>Перевод</th><th>Example</th></tr></thead><tbody>`+
 g.items.map(([w,t,e])=>`<tr data-s="${esc((w+' '+t).toLowerCase())}"><td>${esc(w)}</td><td>${esc(t)}</td><td class="tr">${mark(esc(e),t)}</td></tr>`).join('')+`</tbody></table>`}
$('#vbody').innerHTML=vh;
const nV=VOCAB.reduce((a,g)=>a+g.items.length,0);$('#vcount').textContent=nV+' слов и выражений';
$('#vtog').onclick=e=>{const b=$('#vbody'),h=b.hidden=!b.hidden;e.target.textContent=h?'Показать словарь':'Скрыть словарь';e.target.setAttribute('aria-expanded',!h);$('#vsearch').hidden=h};
$('#vsearch').oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;
 document.querySelectorAll('#vbody tr[data-s]').forEach(r=>{const s=!q||r.dataset.s.includes(q);r.hidden=!s;if(s)n++});
 document.querySelectorAll('#vbody table').forEach(t=>{const any=[...t.tBodies[0].rows].some(r=>!r.hidden);t.hidden=!any;t.previousElementSibling.hidden=!any});
 $('#vcount').textContent=q?`Найдено: ${n}`:nV+' слов и выражений'};

// ---- exercises
const score={ok:0,done:0,total:0};
function upd(){$('#score').textContent=score.ok+' / '+score.done;$('#done').textContent=score.done;$('#total').textContent=score.total}
const ST='<span class="st" aria-live="polite"></span>';
function mcq(id,arr){score.total+=arr.length;$('#'+id).innerHTML=arr.map((x,i)=>`<div class="q mc" data-a="${x.a}"><p class="qt tr"><span class="n">${i+1}.</span>${esc(x.q)}</p><div class="opts">${x.o.map((o,j)=>`<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="act"><button type="button" class="show">Показать ответ</button>${ST}</div><div class="exp tr">${x.ex}</div></div>`).join('')}
function gaps(id,arr){score.total+=arr.length;$('#'+id).innerHTML=arr.map((x,i)=>{const m=x.s.match(/([A-Za-z]*)___/);const pre=m?m[1]:'';
 const html=esc(x.s).replace(/([A-Za-z]*)___/,`<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${pre?pre+'…':'…'}" aria-label="Пропуск ${i+1}" data-pre="${pre}">`);
 return `<div class="q gap" data-ans="${esc(x.a.join('|'))}"><p class="qt tr"><span class="n">${i+1}.</span>${html}</p><div class="act"><button type="button" class="show">Показать ответ</button>${ST}</div><div class="exp tr">Ответ: <b>${esc(x.a[0])}</b>. ${x.ex}</div></div>`}).join('')}
function rws(id,arr){$('#'+id).innerHTML=arr.map((x,i)=>`<div class="q rw" data-ans="${esc(x.a.join('|'))}"><p class="qt tr"><span class="n">${i+1}.</span>${esc(x.q)}</p><textarea aria-label="Твой вариант ${i+1}" placeholder="Напиши свой вариант и нажми «Проверить»…"></textarea><div class="act"><button type="button" class="pri chk">Проверить</button><button type="button" class="show">Показать ответ</button>${ST}</div><div class="exp tr">Образец: <b>${esc(x.a[0])}</b><br>${esc(x.ex)}</div></div>`).join('')}
gaps('vx1',VX1);gaps('vx2',VX2);mcq('vx3',VX3);
$('#th-emph').innerHTML=TH_EMPH;mcq('ex-emph',EX_EMPH);rws('rw-emph',RW_EMPH);
$('#th-adv').innerHTML=TH_ADV;mcq('ex-adv',EX_ADV);
$('#th-link').innerHTML=TH_LINK;mcq('ex-link',EX_LINK);

// speaking
$('#sp-format').innerHTML=SPEAK_FORMAT.map(([a,b,c])=>`<div><b>${a}</b><em>${b}</em><p>${c}</p></div>`).join('');
const pc=a=>a.map(([h,l])=>`<div class="pcard"><h4>${h}</h4><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
$('#sp-phr').innerHTML=pc(SPEAK_PHRASES);
$('#sp-topics').innerHTML=SPEAK_TOPICS.map(t=>`<div class="topic"><h4>${esc(t.t)}</h4>${t.qs.map(([q,a])=>`<div class="tq"><p class="tr">${esc(q)}</p><button type="button" class="tog">Пример ответа</button><div class="exp tr">${mark(esc(a))}</div></div>`).join('')}</div>`).join('');
$('#ct-tips').innerHTML=CT_TIPS;
const TT={};TEXTS.forEach(t=>TT[t.id]=t.title);
$('#ct-cards').innerHTML=CT_CARDS.map((c,i)=>`<div class="card"><h4><span>Card ${i+1} · ${esc(c.t)}</span>${c.src?`<a href="#${c.src}">Текст: ${esc(TT[c.src])}</a>`:''}</h4><div class="cq tr"><div class="c">${esc(c.q)}</div>${c.prompts.map((x,j)=>`<div class="p p${j+1}">${esc(x)}</div>`).join('')}</div><div class="cd"><p class="dec tr">Then decide: ${esc(c.decide)}</p><div class="act" style="margin:0 0 10px"><button type="button" class="tm" data-s="120">Таймер 2:00</button><button type="button" class="tm" data-s="60">Таймер 1:00</button><span class="timer" aria-live="polite"></span></div><button type="button" class="tog">Пример диалога</button><div class="exp dlg tr">${c.dlg.map(([s,t])=>`<p><b>${s}:</b> ${mark(esc(t))}</p>`).join('')}</div></div></div>`).join('');
// texts
$('#texts-body').innerHTML=TEXTS.map(t=>`<article class="text" id="${t.id}"><header><div><h3>${esc(t.title)}</h3><small>${esc(t.src)}</small></div><button type="button" class="rutog" aria-pressed="false">Построчный перевод</button></header><div class="lines">${t.lines.map(([en,ru])=>en.startsWith('#')?`<p class="lh tr">${esc(en.slice(1))}</p>`:`<p class="ln"><span class="tr">${esc(en)}</span><span class="ru">${esc(ru)}</span></p>`).join('')}</div><div class="blockhead"><h3>Test по тексту</h3><button data-all="ex-${t.id}">Показать все ответы</button></div><div class="ex" id="ex-${t.id}"></div></article>`).join('');
TEXTS.forEach(t=>mcq('ex-'+t.id,EX_TEXTS[t.id]));
mcq('ex-sp',EX_SPEAK);

// proposal
$('#pr-th').innerHTML=PROP_THEORY;$('#pr-ph').innerHTML=pc(PROP_PHRASES);$('#pr-task').innerHTML='<h3>Exam task</h3>'+PROP_TASK;
$('#pr-model').innerHTML=PROP_MODEL;$('#pr-notes').innerHTML=PROP_NOTES.map(n=>`<li>${esc(n)}</li>`).join('');
{const t=$('#pr-model').cloneNode(true);t.querySelector('h4').remove();t.querySelectorAll('b').forEach(b=>b.remove());$('#pr-wc').textContent='Объём образца: '+t.textContent.trim().split(/\s+/).length+' слов (без заголовков).'}
mcq('ex-pr',EX_PROP);
upd();

// ---- interactions: auto-check
const norm=s=>s.trim().toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ');
const normS=s=>norm(s).replace(/\bit is\b/g,"it's").replace(/\bi am\b/g,"i'm").replace(/[.,!?;:–—-]/g,' ').replace(/\s+/g,' ').trim();
function status(q,ok,msg){const s=q.querySelector('.st');s.textContent=msg;s.className='st '+(ok?'ok':'bad')}
function count(q,ok){if(q.dataset.c)return;q.dataset.c=1;score.done++;if(ok)score.ok++;upd()}
function pick(o){const q=o.closest('.q');if(q.dataset.solved)return;const ok=+o.dataset.j===+q.dataset.a;count(q,ok);
 if(ok){o.classList.add('ok');q.dataset.solved=1;status(q,true,'Верно!');q.querySelector('.exp').classList.add('on')}
 else{o.classList.add('bad');o.disabled=true;status(q,false,'Неверно – попробуй другой вариант')}}
function gapCheck(q,final){if(q.dataset.solved)return;const inp=q.querySelector('input'),pre=inp.dataset.pre.toLowerCase(),val=norm(inp.value);
 if(!val){inp.classList.remove('ok','bad');status(q,true,'');return}
 const ok=q.dataset.ans.split('|').some(a=>val===a||pre+val===a||(pre&&val===a.slice(pre.length)));
 if(ok){count(q,true);inp.classList.remove('bad');inp.classList.add('ok');q.dataset.solved=1;status(q,true,'Верно!');q.querySelector('.exp').classList.add('on')}
 else if(final){count(q,false);inp.classList.add('bad');status(q,false,'Неверно – попробуй ещё')}
 else{inp.classList.remove('bad')}}
function rwCheck(q){const ta=q.querySelector('textarea'),v=normS(ta.value);if(!v){status(q,false,'Сначала напиши ответ');return}
 const ok=q.dataset.ans.split('|').some(a=>normS(a)===v);ta.style.borderColor=ok?'var(--ok)':'var(--bad)';
 status(q,ok,ok?'Верно!':'Не совпадает с образцом – проверь порядок слов или открой ответ');if(ok)q.querySelector('.exp').classList.add('on')}
function reveal(q){q.querySelector('.exp').classList.add('on');
 if(q.classList.contains('mc')){const c=q.querySelectorAll('.opts button')[+q.dataset.a];c.classList.add('ok');if(!q.dataset.solved){count(q,false);status(q,false,'Правильный ответ подсвечен')}q.dataset.solved=1}
 else if(q.classList.contains('gap')&&!q.dataset.solved){const inp=q.querySelector('input');count(q,false);if(norm(inp.value))inp.classList.add('bad');q.dataset.solved=1;status(q,false,'')}
 const b=q.querySelector('.show');b.textContent='Ответ показан';b.disabled=true}
document.addEventListener('click',e=>{const t=e.target;
 const o=t.closest('.opts button');if(o){pick(o);return}
 if(t.closest('.show')){reveal(t.closest('.q'));return}
 if(t.closest('.chk')){rwCheck(t.closest('.q'));return}
 if(t.closest('.rutog')){const b=t.closest('.rutog'),on=b.closest('.text').classList.toggle('ru-on');b.setAttribute('aria-pressed',on);b.textContent=on?'Скрыть перевод':'Построчный перевод';return}
 if(t.id==='ru-all'){const on=t.getAttribute('aria-pressed')!=='true';t.setAttribute('aria-pressed',on);t.textContent=on?'Скрыть перевод во всех текстах':'Включить перевод во всех текстах';document.querySelectorAll('.text').forEach(x=>{x.classList.toggle('ru-on',on);const b=x.querySelector('.rutog');b.setAttribute('aria-pressed',on);b.textContent=on?'Скрыть перевод':'Построчный перевод'});return}
 if(t.closest('.tm')){startTimer(t.closest('.tm'));return}
 if(t.closest('.tog')){const b=t.closest('.tog'),x=b.nextElementSibling,on=x.classList.toggle('on');b.textContent=on?'Скрыть':b.dataset.l;return}
 const all=t.closest('[data-all]');if(all){document.querySelectorAll('#'+all.dataset.all+' .q').forEach(reveal);return}
 const w=t.closest('.w');if(w){showPop(w);e.stopPropagation();return}
 if(!t.closest('#pop'))hidePop()});
document.querySelectorAll('.tog').forEach(b=>b.dataset.l=b.textContent);
document.addEventListener('input',e=>{if(e.target.matches('.gap input'))gapCheck(e.target.closest('.q'),false)});
document.addEventListener('focusout',e=>{if(e.target.matches('.gap input'))gapCheck(e.target.closest('.q'),true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePop();if(e.key==='Enter'&&e.target.matches('.gap input'))gapCheck(e.target.closest('.q'),true)});

let TMR=null;
function startTimer(b){const out=b.parentElement.querySelector('.timer');clearInterval(TMR);document.querySelectorAll('.timer').forEach(x=>x.textContent='');let s=+b.dataset.s;
 const f=()=>{out.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(TMR);out.textContent='Время!'}s--};f();TMR=setInterval(f,1000)}
// ---- word wrapping for translation
function wrap(root){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/[A-Za-z]/.test(n.data)&&!n.parentElement.closest('button,textarea,.w,#pop')?1:2});
 const ns=[];while(tw.nextNode())ns.push(tw.currentNode);
 for(const n of ns){const f=document.createDocumentFragment();const parts=n.data.split(/([A-Za-z][A-Za-z'’]*(?:-[A-Za-z]+)*)/);
  parts.forEach((p,i)=>{if(i%2){const s=document.createElement('span');s.className='w';s.textContent=p;f.appendChild(s)}else if(p)f.appendChild(document.createTextNode(p))});n.replaceWith(f)}}
document.querySelectorAll('.tr').forEach(wrap);
const pop=$('#pop');
function showPop(w){const word=w.textContent,tr=look(word);const ph=w.closest('.ph');
 let h=`<b>${esc(word)}</b> — ${tr?esc(tr):(/^[A-Z]/.test(word)?'имя / название':'нет в словаре')}`;
 if(ph&&ph.dataset.t)h+=`<small>Выражение «${esc(ph.textContent)}» — ${esc(ph.dataset.t)}</small>`;
 pop.innerHTML=h;pop.style.display='block';const r=w.getBoundingClientRect();const pw=pop.offsetWidth;
 let x=r.left+scrollX;x=Math.max(8,Math.min(x,scrollX+document.documentElement.clientWidth-pw-8));
 pop.style.left=x+'px';pop.style.top=(r.bottom+scrollY+6)+'px'}
function hidePop(){pop.style.display='none'}
addEventListener('resize',hidePop);
}
