(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],ja=document.documentElement.lang==='ja',L=(e,j)=>ja?j:e,root=document.body.dataset.root;
const store={get(k,s=sessionStorage){try{return s.getItem(k)}catch{return null}},set(k,v,s=sessionStorage){try{s.setItem(k,v)}catch{}}};
// lets the folder be opened from disk, where directory links have no index
if(location.protocol==='file:')$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(!/^(https?|mailto|#)/.test(h))a.setAttribute('href',h.replace(/(^|\/)(?=$|[?#])/,'$1index.html'))});
const link=p=>root+p+(location.protocol==='file:'?'index.html':'');
// consent-aware events: nothing is recorded until the visitor allows it
const track=(event,d={})=>{if(store.get('rx-consent',window.localStorage)==='yes')(window.dataLayer=window.dataLayer||[]).push({event,...d})};
if(document.body.dataset.product)track('product_view',{product:document.body.dataset.product});
/* menus */
const mbs=$$('.mb'),shut=f=>mbs.forEach(b=>{if(b.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');if(f)b.focus()}});
mbs.forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';shut();b.setAttribute('aria-expanded',String(!o))});
const mt=$('.mt'),nav=$('nav.m'),mob=o=>{nav.classList.toggle('open',o);mt.setAttribute('aria-expanded',String(o));document.body.classList.toggle('lock',o)};
mt.onclick=()=>mob(!nav.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'){shut(true);if(nav.classList.contains('open')){mob(false);mt.focus()}}});
document.addEventListener('click',e=>{if(!e.target.closest('nav.m'))shut()});
$('nav.m').addEventListener('focusout',e=>{if(e.relatedTarget&&!e.relatedTarget.closest('nav.m'))shut()});
/* 3D: the engine loads after the page is ready; the rendered stills underneath stay if it cannot */
let wl;const world=()=>wl||(wl=new Promise((ok,no)=>{const c=document.createElement('canvas');if(!(c.getContext('webgl2')))return no();const s=document.createElement('script');s.src=$('script[src$="app.js"]').src.replace(/app\.js$/,'world.js');s.onload=()=>ok(window.RxWorld);s.onerror=no;document.head.append(s)}));
const mk=async h=>{const W=await world();const w=new W(h);w.cv.addEventListener('webglcontextlost',()=>h.classList.remove('live'));return w};
const ready=f=>document.readyState==='complete'?setTimeout(f,60):addEventListener('load',()=>setTimeout(f,60));
const follow=(el,w)=>el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=el.getBoundingClientRect();w.aim((e.clientX-b.left)/b.width*2-1,(e.clientY-b.top)/b.height*2-1)});
let heroW=null;const hs=$('#stage'),heroP=hs&&new Promise(ok=>ready(async()=>{try{ok(heroW=await mk(hs))}catch{ok(null)}}));if(hs)heroP.then(w=>{if(!w)return;
 const cap=$('.cap'),C={capsule:L('You discover a medicine','医薬品を発見する'),open:L('Each bead is a safety report','一粒一粒が、安全性報告'),cases:L('Every case, most urgent first','すべての症例を、緊急度順に'),reports:L('Every period, reported','すべての期間を、報告書に'),signal:L('One signal, found','見つかった、ひとつのシグナル')};let own=true;
 const show=(s,ms)=>{cap.textContent=C[s];return w.to(s,ms)};w.draw('capsule','capsule',1);hs.classList.add('live');cap.textContent=C.capsule;w.nudge(.035);setTimeout(()=>own&&!w.hold&&show('open',2300),1300);
 follow($('.hero'),w);addEventListener('scroll',()=>scrollY<innerHeight&&w.scroll(scrollY/innerHeight),{passive:true});$$('[data-dots]').forEach(a=>{const on=()=>{own=false;show(a.dataset.dots,1500)},off=()=>show('open',1500);a.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&on());a.addEventListener('focus',on);a.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&off());a.addEventListener('blur',off)});
 let iw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==iw){iw=innerWidth;w.size();w.redraw()}})});
/* entrances, counters and tilt. All of it is decoration on content that is already there */
if(document.documentElement.classList.contains('anim')){
 const num=e=>{const f=e.textContent,t0=performance.now(),go=n=>{const p=Math.min(1,(n-t0)/1300),q=1-Math.pow(1-p,4);e.textContent=p<1?f.replace(/\d[\d,]*/g,m=>{const v=Math.round(+m.replace(/,/g,'')*q);return m.includes(',')?v.toLocaleString('en-US'):v}):f;if(p<1)requestAnimationFrame(go)};requestAnimationFrame(go)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const t=e.target;if(t.matches('.num'))return num(t);t.classList.add('in');setTimeout(()=>t.classList.add('done'),1300)}),{threshold:.25});const io0=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io0.disconnect();e.target.classList.add('in');setTimeout(()=>e.target.classList.add('done'),1400)}),{threshold:.04});if($('.eq'))io0.observe($('.eq'));
 $$('.dg,.facts,.side,.pvx img,.dom3,.end img,.facts .num,.story .num').forEach(e=>io.observe(e));
 $$('.dg a').forEach(c=>{c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*34+'deg');c.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*26+'deg');c.classList.add('tilt')});c.addEventListener('pointerleave',()=>c.classList.remove('tilt'))});
 const as=$('.asm .ly');if(as){let on=0;const f=()=>{on=0;const b=as.getBoundingClientRect(),m=(b.top+b.height/2-innerHeight*.52)/(innerHeight*.62);as.style.setProperty('--e',Math.max(0,Math.min(1,m)).toFixed(3))};addEventListener('scroll',()=>{if(!on)on=requestAnimationFrame(f)},{passive:true});f()}
}
/* scroll story: position on the page drives the same beads from cases to reports to signals */
const st3=$('#story');if(st3){const vp=$('.vp',st3),steps=$$('.step',st3),Q=['open','cases','reports','signal'];const io=new IntersectionObserver(async es=>{if(!es[0].isIntersecting)return;io.disconnect();let w;try{w=await mk(vp)}catch{return}st3.classList.add('live');w.size();w.hold=true;let c=0,raf=0;
 const goal=()=>{const m=innerHeight*(innerWidth<900?.7:.55),y=steps.map(s=>{const b=s.getBoundingClientRect();return b.top+b.height/2});if(y[0]>m)return Math.max(0,1-(y[0]-m)/(innerHeight*.6));for(let i=0;i<2;i++)if(y[i+1]>m){const t=(m-y[i])/(y[i+1]-y[i]);return 1+i+Math.max(0,Math.min(1,(t-.22)/.56))}return 3};
 const tick=()=>{const g=goal(),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;c=calm?Math.round(g):c+(g-c)*.16;if(Math.abs(g-c)<.002)c=g;const i=Math.min(2,Math.floor(c));w.look();w.draw(Q[i],Q[i+1],c-i);steps.forEach((s,k)=>s.classList.toggle('on',Math.round(c)===k+1));vp.dataset.k=Math.max(0,Math.round(c)-1);raf=(c!==g||Math.abs(w.tx-w.rx)+Math.abs(w.ty-w.ry)>.001)?requestAnimationFrame(tick):0};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{w.size();kick()});vp.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const b=vp.getBoundingClientRect();w.ty=((e.clientX-b.left)/b.width*2-1)*.35;w.tx=((e.clientY-b.top)/b.height*2-1)*.25;kick()}});vp.onclick=()=>$('a',steps[vp.dataset.k||0]).click();kick()},{rootMargin:'500px'});ready(()=>io.observe(st3))}
/* film */
const film=$('#film');if(film){const cv=$('canvas',film),sc=$('.scr',film),cc=$('.cc span',film),pp=$('[data-pp]',film),rg=$('input',film),D=JSON.parse($('script[type="application/json"]',film).textContent),T=D[D.length-1].t;let t=0,run=false,last=0,F,from,started=false,done=false;
 const paint=()=>{let i=D.findIndex((s,k)=>t<(D[k+1]?.t??1e9));const s=D[i],p=i?Math.min(1,(t-s.t)/2.2):1;F.draw(i?D[i-1].s:s.s,s.s,p);cc.textContent=s.c;rg.value=t;rg.setAttribute('aria-valuetext',Math.floor(t)+' / '+(T+5)+' s')};
 const label=()=>pp.textContent=run?L('Pause','一時停止'):L('Play','再生');
 const tick=n=>{if(!run)return;t+=Math.min(.1,(n-last)/1000);last=n;if(t>=T+5){t=T+5;run=false;label();if(!done){done=true;track('film_complete')}}paint();requestAnimationFrame(tick)};
 const play=o=>{if(o&&t>=T+5)t=0;run=o;label();if(o){if(!started){started=true;track('film_start')}last=performance.now();requestAnimationFrame(tick)}};
 rg.max=T+5;$$('[data-film]').forEach(b=>b.onclick=()=>{from=b;film.showModal();const go=()=>{t=0;paint();play(true)};if(F){F.mount&&F.mount(sc);F.size();go();return}(async()=>{try{F=(hs&&await heroP)||await mk(sc);if(!film.open)return void(F=null);cancelAnimationFrame(F.f);F.busy=false;F.hold=true;F.mount(sc);sc.classList.add('live')}catch{try{F=new Field(cv,1100)}catch{sc.hidden=true;$('details',film).open=true;return}}go()})()});
 pp.onclick=()=>play(!run);rg.oninput=()=>{t=+rg.value;paint()};$('[data-cc]',film).onclick=e=>{const o=cc.parentNode.hidden;cc.parentNode.hidden=!o;e.target.setAttribute('aria-pressed',String(o))};
 $('[data-x]',film).onclick=()=>film.close();film.addEventListener('close',()=>{run=false;if(heroW&&F===heroW){heroW.mount(hs);heroW.hold=false;heroW.draw('open','open',1)}from?.focus()});addEventListener('resize',()=>{if(film.open&&F){F.size();paint()}})}
/* example windows */
$$('.demo').forEach(d=>{const b=$$('[role=tab]',d),go=(i,f)=>{b.forEach((x,k)=>{x.setAttribute('aria-selected',String(k===i));x.tabIndex=k===i?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=k!==i});if(f)b[i].focus()};b.forEach((x,i)=>{x.onclick=()=>go(i);x.onkeydown=e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:b.length-1}[e.key];if(n!=null){e.preventDefault();go((n+b.length)%b.length,true)}}})});
/* suggestion and decision */
$$('.ai').forEach(a=>{const s=$('.sug',a),h=$('.hist',a),st=$('.st',a),v=$('.num',a),now=()=>new Date().toLocaleTimeString(ja?'ja-JP':'en-GB',{hour:'2-digit',minute:'2-digit'}),init=[v.textContent,st.textContent,h.innerHTML];
 const add=(k,x)=>h.insertAdjacentHTML('beforeend',`<li><b>${k}</b><span>${x}</span></li>`),end=(val,edit)=>{s.classList.add('done');st.textContent=L('Decided by the reviewer','レビュー担当者が決定');v.textContent=val;if(edit)add(L('Reviewer edit','担当者による修正'),init[0]+' → '+val);add(L('Decision','決定'),L('Recorded by Dr. Sample Reviewer, ','記録者:サンプル担当医師、')+now());$('.meter',a).hidden=true;$('.q',a).hidden=true;const r=$('.re',a);r.hidden=false;$('button',r).focus()};
 $('[data-ok]',a).onclick=()=>end(init[0]);$('[data-no]',a).onclick=()=>end(L('Not serious','非重篤'),1);
 $('.re button',a).onclick=()=>{s.classList.remove('done');v.textContent=init[0];st.textContent=init[1];h.innerHTML=init[2];$('.meter',a).hidden=false;$('.q',a).hidden=false;$('.re',a).hidden=true;$('[data-ok]',a).focus()}});
/* architecture */
const ar=$('.arch');if(ar)$$('.col button',ar).forEach(b=>b.onclick=()=>{const c=b.parentNode,o=!c.classList.contains('on');$$('.col',ar).forEach(x=>{x.classList.remove('on');$('button',x).setAttribute('aria-pressed','false')});ar.classList.toggle('pick',o);if(o){c.classList.add('on');b.setAttribute('aria-pressed','true')}});
/* filters live in the URL, so reload and Back keep them */
$$('[data-filter]').forEach(box=>{const items=$$('[data-i]',$(box.dataset.filter)),q=new URLSearchParams(location.search),chips=$$('.chip[data-k]',box),sels=$$('select',box),cnt=$('.cnt',box.parentNode),emp=$('.empty',box.parentNode),st={};
 [...new Set([...chips.map(c=>c.dataset.k),...sels.map(s=>s.name)])].forEach(k=>st[k]=q.get(k)||'');
 const go=()=>{let n=0;items.forEach(i=>{const s=Object.entries(st).every(([k,v])=>!v||(i.dataset[k]||'').split(' ').includes(v));i.hidden=!s;n+=s});$$('[data-sec]').forEach(s=>s.hidden=!$$('[data-i]',s).some(i=>!i.hidden));chips.forEach(c=>c.setAttribute('aria-pressed',String(st[c.dataset.k]===c.dataset.v)));sels.forEach(s=>s.value=st[s.name]);cnt.textContent=L(`${n} shown`,`${n}件を表示`);if(emp)emp.hidden=n>0;const u=new URLSearchParams();Object.entries(st).forEach(([k,v])=>v&&u.set(k,v));history.replaceState(history.state,'',location.pathname+(u+''?'?'+u:'')+location.hash)};
 chips.forEach(c=>c.onclick=()=>{st[c.dataset.k]=c.dataset.v;go()});sels.forEach(s=>s.onchange=()=>{st[s.name]=s.value;go()});$$('[data-reset]',box.parentNode).forEach(b=>b.onclick=()=>{Object.keys(st).forEach(k=>st[k]='');go()});go()});
/* dates: sessions close and events archive on their own */
$$('[data-ends]').forEach(e=>{const past=Date.now()>Date.parse(e.dataset.ends);$$('[data-up]',e).forEach(x=>x.hidden=past);$$('[data-past]',e).forEach(x=>x.hidden=!past);const to=past&&$('#past');if(to&&e.closest('#upcoming'))to.append(e)});
/* dialogs */
$$('[data-dlg]').forEach(b=>b.onclick=()=>{const d=$('#'+b.dataset.dlg);d.showModal();d.onclose=()=>b.focus()});$$('dialog [data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('[data-consent]').forEach(b=>b.addEventListener('click',()=>{store.set('rx-consent',b.dataset.consent,window.localStorage);if(b.dataset.consent==='no')window.dataLayer=[];const cs=$('#consent-state');if(cs)cs.textContent=b.dataset.consent==='yes'?L('Optional analytics are on.','任意の分析はオンです。'):L('Optional analytics are off.','任意の分析はオフです。')}));
/* forms */
const msg={need:l=>L(`Enter your ${l.toLowerCase()}.`,`${l}を入力してください。`),mail:L('Enter an email like name@company.com.','name@company.com の形式で入力してください。')};
$$('form.f').forEach(f=>{const demo=f.id==='demo',q=new URLSearchParams(location.search);f.noValidate=true;let sent=false;
 if(demo){['product','domain'].forEach(k=>{if(q.get(k)&&[...f[k].options].some(o=>o.value===q.get(k)))f[k].value=q.get(k)});f.addEventListener('input',()=>track('demo_start'),{once:true})}
 const chk=i=>{const l=i.closest('label'),n=$('.lb',l).textContent,v=i.value.trim();let m='';if(i.required&&!v)m=msg.need(n);else if(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m=msg.mail;const e=$('.err',l);e.textContent=m;i.setAttribute('aria-invalid',String(!!m));return!m};
 const ins=$$('input:not([type=checkbox]),select',f);ins.forEach(i=>i.oninput=()=>i.getAttribute('aria-invalid')==='true'&&chk(i));
 f.onsubmit=e=>{e.preventDefault();if(sent)return;const bad=ins.filter(i=>!chk(i));if(bad.length)return bad[0].focus();
  const fail=$('.bad',f);if(q.get('simulate')==='failure'&&!f.dataset.tried){f.dataset.tried=1;fail.hidden=false;fail.focus();return}
  if(fail)fail.hidden=true;sent=true;
  if(!demo){f.hidden=true;const d=f.nextElementSibling;d.hidden=false;d.focus();return}
  const ref='RX-'+Date.now().toString(36).toUpperCase().slice(-6),team={US:L('Americas team','米州チーム'),CA:L('Americas team','米州チーム'),IN:L('India team','インドチーム'),JP:L('Japan team','日本チーム')}[f.country.value]||L('global team','グローバルチーム');
  store.set('rx-ref',JSON.stringify({ref,team,product:f.product.value?f.product.selectedOptions[0].text:''}));track('demo_submit',{product:f.product.value});location.replace(link('confirmation/'))}});
const cf=$('#receipt');if(cf){const r=JSON.parse(store.get('rx-ref')||'null');$('#has').hidden=!r;$('#none').hidden=!!r;if(r){$('#ref').textContent=r.ref;$('#team').textContent=r.team;$('#rp').textContent=r.product||L('Full platform','プラットフォーム全体')}}
/* cost calculator */
const cc2=$('#calc');if(cc2){const fm=n=>new Intl.NumberFormat(ja?'ja-JP':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n),go=()=>{const v={},y=+cc2.years.value;let ok=true;['b1','b2','s1','s2'].forEach(k=>{const i=cc2[k],n=i.value===''?NaN:+i.value,bad=!(n>=0);$('.err',i.closest('label')).textContent=bad?L('Enter zero or more.','0以上の数値を入力してください。'):'';i.setAttribute('aria-invalid',String(bad));ok=ok&&!bad;v[k]=n});const o=$('#cout');if(!ok){o.hidden=true;return}o.hidden=false;const b=v.b1+v.b2*y,s=v.s1+v.s2*y,m=Math.max(b,s,1),d=b-s;$('#cb i').style.width=b/m*100+'%';$('#cs i').style.width=s/m*100+'%';$('#cb b').textContent=fm(b);$('#cs b').textContent=fm(s);$('#cd').textContent=d===0?L('No difference','差額なし'):fm(Math.abs(d))+' '+(d>0?L('less to subscribe','サブスクリプションの方が低コスト'):L('less to build','自社構築の方が低コスト'));$('#ca').textContent=L(`Per year: build ${fm(b/y)}, subscribe ${fm(s/y)}`,`年平均:自社構築 ${fm(b/y)}、サブスクリプション ${fm(s/y)}`)};cc2.oninput=go;go()}
const ro=$('#roi');if(ro){const go=()=>{const b=+ro.ben.value,c=+ro.cost.value;$('#rout').textContent=c>0?Math.round((b-c)/c*100)+'%':L('Unavailable','算出不可')};ro.oninput=go;go()}
/* search */
const sf=$('#search');if(sf)fetchIdx().then(ix=>{const inp=$('input',sf),out=$('#res'),n=s=>s.toLowerCase().normalize('NFKC').trim();
 const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
 const run=()=>{const q=n(inp.value);history.replaceState(null,'',location.pathname+(q?'?q='+encodeURIComponent(inp.value.trim()):''));if(!q){out.innerHTML='';return}
  const ws=q.split(/\s+/),r=ix.map(p=>{const t=n(p.t),k=p.k.map(n),d=n(p.d);let s=0;if(t===q||k.includes(q))s+=100;if(t.includes(q))s+=40;if(k.some(x=>x.includes(q)))s+=30;const all=t+' '+k.join(' ')+' '+d;const h=ws.filter(w=>all.includes(w)).length;s+=h===ws.length?12:0;if(d.includes(q))s+=6;return[s,p]}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,12);
  let near=null;if(!r.length||r[0][0]<40){let b=3;ix.forEach(p=>[p.t,...p.k].forEach(x=>{const d=lev(q,n(x));if(d&&d<b&&d<=Math.max(1,q.length*.3)){b=d;near=p}}))}
  const row=p=>`<li><a class="r" href="${link(p.u)}"><span class="k">${p.g}</span><span><b>${p.t}</b><br>${p.d}</span><span class="go">${L('Open','開く')}</span></a></li>`;
  out.innerHTML=(near?`<p class="note">${L('Did you mean','もしかして')} <a href="${link(near.u)}"><b>${near.t}</b></a>${L('?','')}</p><br>`:'')+(r.length?`<p class="cnt">${L(r.length+' results',r.length+'件')}</p><ul class="list">${r.map(x=>row(x[1])).join('')}</ul>`:near?'':`<h2>${L('Nothing matches that yet','一致する結果がありません')}</h2><div class="acts"><a class="btn" href="${link('platform/')}">${L('Browse the platform','プラットフォームを見る')}</a><a class="btn o" href="${link('solutions/')}">${L('Browse solutions','ソリューションを見る')}</a><a class="btn o" href="${link('contact/')}">${L('Contact','お問い合わせ')}</a></div>`)};
 inp.value=new URLSearchParams(location.search).get('q')||'';let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(run,120)};sf.onsubmit=e=>{e.preventDefault();run()};run();if(!inp.value)inp.focus({preventScroll:true})});
function fetchIdx(){return new Promise(r=>{const s=document.createElement('script');s.src=$('#search').dataset.ix;s.onload=()=>r(window.RXI);document.head.append(s)})}
})();
