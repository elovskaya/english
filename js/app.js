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
function mcq(id,arr){score.total+=arr.length;$('#'+id).innerHTML=arr.map((x,i)=>`<div class="q" data-a="${x.a}"><p class="qt tr"><span class="n">${i+1}.</span>${esc(x.q)}</p><div class="opts">${x.o.map((o,j)=>`<button type="button" data-j="${j}" aria-pressed="false">${esc(o)}</button>`).join('')}</div><div class="act"><button type="button" class="pri show">Показать ответ</button></div><div class="exp tr"><span class="verdict"></span> ${x.ex}</div></div>`).join('')}
function gaps(id,arr){score.total+=arr.length;$('#'+id).innerHTML=arr.map((x,i)=>{const m=x.s.match(/([A-Za-z]*)___/);const pre=m?m[1]:'';
 const html=esc(x.s).replace(/([A-Za-z]*)___/,`<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${pre?pre+'…':'…'}" aria-label="Пропуск ${i+1}" data-pre="${pre}">`);
 return `<div class="q gap" data-ans="${esc(x.a.join('|'))}"><p class="qt tr"><span class="n">${i+1}.</span>${html}</p><div class="act"><button type="button" class="pri show">Показать ответ</button></div><div class="exp tr"><span class="verdict"></span> Answer: <b>${esc(x.a[0])}</b>. ${x.ex}</div></div>`}).join('')}
function rws(id,arr){$('#'+id).innerHTML=arr.map((x,i)=>`<div class="q rw"><p class="qt tr"><span class="n">${i+1}.</span>${esc(x.q)}</p><textarea aria-label="Твой вариант ${i+1}" placeholder="Напиши свой вариант…"></textarea><div class="act"><button type="button" class="pri show">Показать ответ</button></div><div class="exp tr">Model: <b>${esc(x.a)}</b><br>${esc(x.ex)}</div></div>`).join('')}
gaps('vx1',VX1);gaps('vx2',VX2);mcq('vx3',VX3);
$('#th-emph').innerHTML=TH_EMPH;mcq('ex-emph',EX_EMPH);rws('rw-emph',RW_EMPH);
$('#th-adv').innerHTML=TH_ADV;mcq('ex-adv',EX_ADV);
$('#th-link').innerHTML=TH_LINK;mcq('ex-link',EX_LINK);

// speaking
$('#sp-format').innerHTML=SPEAK_FORMAT.map(([a,b,c])=>`<div><b>${a}</b><em>${b}</em><p>${c}</p></div>`).join('');
const pc=a=>a.map(([h,l])=>`<div class="pcard"><h4>${h}</h4><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
$('#sp-phr').innerHTML=pc(SPEAK_PHRASES);
$('#sp-topics').innerHTML=SPEAK_TOPICS.map(t=>`<div class="topic"><h4>${esc(t.t)}</h4>${t.qs.map(([q,a])=>`<div class="tq"><p class="tr">${esc(q)}</p><button type="button" class="tog">Пример ответа</button><div class="exp tr">${mark(esc(a))}</div></div>`).join('')}</div>`).join('');
$('#sp-p3').innerHTML=`<h3>${esc(P3_TASK.q)}</h3><p>Prompts: <b>${P3_TASK.prompts.join(' · ')}</b></p><p>Then decide: <i>${esc(P3_TASK.follow)}</i></p><button type="button" class="tog">Пример диалога</button><div class="exp dlg">${P3_TASK.model.map(([s,t])=>`<p><b>${s}:</b> ${esc(t)}</p>`).join('')}</div>`;
mcq('ex-sp',EX_SPEAK);

// proposal
$('#pr-th').innerHTML=PROP_THEORY;$('#pr-ph').innerHTML=pc(PROP_PHRASES);$('#pr-task').innerHTML='<h3>Exam task</h3>'+PROP_TASK;
$('#pr-model').innerHTML=PROP_MODEL;$('#pr-notes').innerHTML=PROP_NOTES.map(n=>`<li>${esc(n)}</li>`).join('');
{const t=$('#pr-model').cloneNode(true);t.querySelector('h4').remove();t.querySelectorAll('b').forEach(b=>b.remove());$('#pr-wc').textContent='Объём образца: '+t.textContent.trim().split(/\s+/).length+' слов (без заголовков).'}
mcq('ex-pr',EX_PROP);
upd();

// ---- interactions
const norm=s=>s.trim().toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ');
function reveal(q){if(q.dataset.r)return;q.dataset.r=1;const v=q.querySelector('.verdict');
 if(q.dataset.a!==undefined){const a=+q.dataset.a,bs=q.querySelectorAll('.opts button');const sel=q.querySelector('.opts button[aria-pressed=true]');
  bs[a].classList.add('ok');let ok=false;if(sel){ok=+sel.dataset.j===a;if(!ok)sel.classList.add('bad')}
  score.done++;if(ok)score.ok++;v.textContent=sel?(ok?'Верно!':'Неверно.'):'Ответ:';v.className='verdict '+(sel?(ok?'ok':'bad'):'');upd()}
 else if(q.dataset.ans){const inp=q.querySelector('input'),pre=inp.dataset.pre.toLowerCase(),val=norm(inp.value);const ans=q.dataset.ans.split('|');
  const ok=!!val&&ans.some(a=>val===a||pre+val===a||(pre&&val===a.slice(pre.length)));inp.classList.add(ok?'ok':'bad');
  score.done++;if(ok)score.ok++;v.textContent=val?(ok?'Верно!':'Неверно.'):'';v.className='verdict '+(ok?'ok':'bad');upd()}
 q.querySelector('.exp').classList.add('on');const b=q.querySelector('.show');if(b){b.textContent='Ответ показан';b.disabled=true}}
document.addEventListener('click',e=>{const t=e.target;
 const o=t.closest('.opts button');if(o){const q=o.closest('.q');if(q.dataset.r)return;q.querySelectorAll('.opts button').forEach(b=>b.setAttribute('aria-pressed',b===o));return}
 if(t.closest('.show')){reveal(t.closest('.q'));return}
 if(t.closest('.tog')){const b=t.closest('.tog'),x=b.nextElementSibling,on=x.classList.toggle('on');b.textContent=on?'Скрыть':(b.dataset.l||(b.dataset.l=b.textContent));if(!on)b.textContent=b.dataset.l;return}
 const all=t.closest('[data-all]');if(all){document.querySelectorAll('#'+all.dataset.all+' .q').forEach(reveal);return}
 const w=t.closest('.w');if(w){showPop(w);e.stopPropagation();return}
 if(!t.closest('#pop'))hidePop()});
document.querySelectorAll('.tog').forEach(b=>b.dataset.l=b.textContent);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePop();if(e.key==='Enter'&&e.target.matches('.gap input'))reveal(e.target.closest('.q'))});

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
