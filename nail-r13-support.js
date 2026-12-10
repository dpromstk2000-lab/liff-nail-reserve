/* R13C NAIL: no auth bypass, automatic business operations or tutorial URL auto-start. */
(()=>{'use strict';
const script=document.currentScript, content=window.NailR13Content, baseRole=script.dataset.role;
const role=baseRole==='ipad'&&window.DPRO_NAIL_PR1?.staffMode?'staff':baseRole;
const current=content[role], entry=document.getElementById('nailR13Support');if(!entry||!current)return;
const publicBase='https://dpromstk2000-lab.github.io/liff-nail-reserve/';
const healthURL='https://dpro-nail-line-api.dpromstk2000.workers.dev/api/health';
const dialog=document.createElement('dialog');dialog.id='nailR13Dialog';dialog.setAttribute('aria-labelledby','nailR13Title');
dialog.innerHTML=`<header><div><h2 id="nailR13Title">操作サポート</h2><p>目的に合わせてお選びください。</p><p id="nailR13Role"></p></div><button type="button" class="nail-r13-close" aria-label="閉じる">閉じる</button></header><div class="nail-r13-grid"><a class="nail-r13-card nail-r13-blue" target="_blank" rel="noopener noreferrer"><b>役割別操作ガイド</b><span>調べる｜必要な業務の手順を確認</span><small>別タブで開く ↗</small></a><button type="button" class="nail-r13-card nail-r13-green"><b>体験型チュートリアル</b><span>覚える｜実際の画面で操作を学ぶ</span><small id="nailR13TourAction">安全なDEMOを確認</small></button><a class="nail-r13-card nail-r13-yellow" target="_blank" rel="noopener noreferrer"><b>印刷用操作マニュアル</b><span>印刷する｜かんたん操作・詳細操作</span><small>別タブで開く ↗</small></a></div><div class="nail-r13-note" role="status" aria-live="polite" id="nailR13Note"></div>`;
document.body.append(dialog);const q=s=>dialog.querySelector(s),note=q('#nailR13Note'),green=q('.nail-r13-green');
q('#nailR13Role').textContent=current.label;q('.nail-r13-blue').href='guide-center.html?role='+role;q('.nail-r13-yellow').href='print-manual.html?role='+role;
const guardNotice='体験は閲覧・説明のみです。予約送信・保存・取消・LINE送信・共有データ初期化は行いません。';
// Recognize only the actual published NAIL role and documented preview parameters.
// Authentication and server-side health remain independent mandatory gates.
function demoReason(){
  const url=new URL(location.href), p=url.searchParams, expected=new URL(current.page,publicBase), sec=window.DPRO_NAIL_PR1;
  const aliases=[expected.pathname,expected.pathname.replace(/\.html$/,'')];
  if(baseRole==='customer')aliases.push(new URL(publicBase).pathname);
  if(url.origin!==expected.origin||!aliases.includes(url.pathname))return '公開DEMOのURLが一致しません';
  if(!sec||sec.systemCode!=='NAIL'||sec.workerOrigin!==new URL(healthURL).origin)return '既存の認証・安全確認スクリプトが読み込まれていません';
  if(sec.demo!==true||sec.staffMode!==false)return '公開DEMOの認証モードではありません';
  const previewRole=baseRole==='owner'||baseRole==='ipad';
  const allowed=previewRole?['v','shop_code','demo','view','auto','embed_demo']:['v','shop_code','demo'];
  for(const key of p.keys())if(!allowed.includes(key)||p.getAll(key).length!==1)return '公開DEMOに対応していないURL指定があります';
  if((p.has('demo')&&p.get('demo')!=='1')||(p.has('shop_code')&&p.get('shop_code')!=='nail_demo'))return '公開DEMO店舗の指定が一致しません';
  if(p.has('view')){
    const views=baseRole==='owner'?['dashboard','today','calendar','treatments','customers','followups','designs','manual','settings']:['today','calendar','tasks','quick'];
    if(!views.includes(p.get('view')))return '公開DEMOの業務画面指定が一致しません';
  }
  if(p.has('auto')||p.has('embed_demo')){
    if(p.get('demo')!=='1'||p.get('shop_code')!=='nail_demo'||(p.has('auto')&&p.get('auto')!=='1')||(p.has('embed_demo')&&p.get('embed_demo')!=='1'))return '製品紹介用DEMOの指定が一致しません';
  }
  return '';
}
function inDemo(){return demoReason()===''}
function loggedIn(){const gate=document.getElementById(baseRole==='owner'?'unlock':baseRole==='ipad'?'loginScreen':'__none');return !gate||gate.classList.contains('hidden')}
let generation=0,focusBefore=null;
function open(){if(dialog.open)return;focusBefore=document.activeElement;green.disabled=false;note.textContent=role==='staff'?'スタッフ限定権限：安全な専用公開DEMOは確認できていないため、体験開始はできません。操作ガイドをご利用ください。':guardNotice;q('#nailR13TourAction').textContent=role==='staff'?'開始不可（専用DEMO未確認）':inDemo()?'この画面で開始（安全確認後）':'対象公開DEMOを確認';dialog.showModal();q('.nail-r13-close').focus({preventScroll:true})}
function close(){if(dialog.open)dialog.close()}
entry.addEventListener('click',open);q('.nail-r13-close').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});dialog.addEventListener('close',()=>{generation++;if(!tour.open)(focusBefore?.isConnected?focusBefore:entry).focus({preventScroll:true})});
// Only explicit server-side evidence permits an explanatory tour. A URL marker alone is never sufficient.
function healthOk(h){return h?.ok===true&&h.systemCode==='NAIL'&&h.shop_code==='nail_demo'&&h.environment==='demo'&&h.productionGuard===true&&h.systemCheckReady===true&&h.versionsAligned===true&&h.database?.ok===true&&h.security?.lineIdentityServerVerify===true&&h.security?.staffBoundaryReady===true&&h.security?.secretsClientExposed===false}
green.addEventListener('click',async()=>{if(role==='staff'){note.textContent='スタッフ専用公開DEMOの隔離と権限が未確認です。開始を停止しています。';return}const g=++generation;green.disabled=true;note.textContent='公開DEMOのサーバー側安全条件を読み取り確認中…';try{const res=await fetch(healthURL,{method:'GET',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});const h=await res.json();if(g!==generation||!dialog.open)return;if(!res.ok||!healthOk(h))throw Error('安全条件未確認');const reason=demoReason();if(reason){note.textContent='安全条件を確認しましたが、体験開始を停止しています。理由：'+reason+'。';const a=document.createElement('a');a.href=new URL(current.page,publicBase).href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=' 対象公開DEMOを別タブで開く ↗（既存認証後に操作サポートから開始）';note.append(a);return}if(!loggedIn()){note.textContent='既存のDEMO認証を完了してから開始してください。認証の自動入力・解除は行いません。';return}close();startTour()}catch(_){if(g===generation&&dialog.open)note.textContent='公開DEMOのサーバー側安全条件を確認できませんでした。体験開始を停止しています。操作ガイドをご利用ください。'}finally{if(g===generation)green.disabled=false}});
const tour=document.createElement('dialog');tour.id='nailR13Tour';tour.setAttribute('aria-labelledby','nailR13TourTitle');tour.innerHTML='<div class="nail-r13-handle" tabindex="0" aria-label="説明カードを移動（矢印キーでも可）">体験型チュートリアル　移動 ⠿</div><div class="nail-r13-body"><h2 id="nailR13TourTitle"></h2><p class="nail-r13-how"></p><p class="nail-r13-warning"></p></div><div class="nail-r13-actions"><button type="button" class="nail-r13-prev">前へ</button><button type="button" class="nail-r13-next">次へ</button><button type="button" class="nail-r13-end">閉じる</button></div>';document.body.append(tour);
const highlight=document.createElement('div');highlight.id='nailR13Highlight';highlight.hidden=true;highlight.setAttribute('aria-hidden','true');document.body.append(highlight);
const steps=current.items.filter(x=>x.target), t=s=>tour.querySelector(s), handle=t('.nail-r13-handle');let i=0,target=null,initial=null,drag=null,observer=null,manual=null;
const clamp=(v,min,max)=>Math.max(min,Math.min(v,Math.max(min,max)));function bounds(){return {w:innerWidth,h:innerHeight}};
function visible(el){return el&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden'}
function remember(){return {x:scrollX,y:scrollY,navs:[...document.querySelectorAll('nav,#sidebar')].map(el=>[el,el.scrollLeft,el.scrollTop])}}
function startTour(){if(!inDemo()||!loggedIn()||!steps.length)return;initial=remember();i=0;manual=null;tour.showModal();observer=new MutationObserver(()=>{if(!loggedIn())endTour()});const gate=document.getElementById(baseRole==='owner'?'unlock':'loginScreen');if(gate)observer.observe(gate,{attributes:true,attributeFilter:['class','style','hidden']});renderStep()}
function endTour(){if(tour.open)tour.close()}
function reveal(el){el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});}
function layout(){if(!tour.open||!target||!visible(target))return;const r=target.getBoundingClientRect(),v=bounds();const l=clamp(r.left,0,v.w),top=clamp(r.top,0,v.h),right=clamp(r.right,0,v.w),bottom=clamp(r.bottom,0,v.h);Object.assign(highlight.style,{left:l+'px',top:top+'px',width:Math.max(0,right-l)+'px',height:Math.max(0,bottom-top)+'px'});highlight.hidden=right<=l||bottom<=top;const w=tour.offsetWidth,h=tour.offsetHeight;const cand=[[right+10,top],[l-w-10,top],[l,bottom+10],[l,top-h-10],[8,8],[8,v.h-h-8]].map(([x,y])=>[clamp(x,8,v.w-w-8),clamp(y,8,v.h-h-8)]);const overlap=([x,y])=>Math.max(0,Math.min(x+w,right+4)-Math.max(x,l-4))*Math.max(0,Math.min(y+h,bottom+4)-Math.max(y,top-4));let best=manual?[clamp(manual.x,8,v.w-w-8),clamp(manual.y,8,v.h-h-8)]:cand.find(c=>overlap(c)===0);if(!best||overlap(best)>0)best=cand.reduce((a,b)=>overlap(a)<=overlap(b)?a:b);Object.assign(tour.style,{left:best[0]+'px',top:best[1]+'px'})}
function renderStep(){if(!tour.open)return;const s=steps[i];target=document.querySelector(s.target);manual=null;t('#nailR13TourTitle').textContent=`${i+1}/${steps.length} ${s.title}`;t('.nail-r13-how').textContent=s.how;t('.nail-r13-warning').textContent=s.note;t('.nail-r13-prev').disabled=i===0;t('.nail-r13-next').textContent=i===steps.length-1?'完了':'次へ';if(!visible(target)){highlight.hidden=true;target=null;t('.nail-r13-warning').textContent='対象が現在表示されていません。開始画面・ナビを確認してください。説明のみ表示し、このステップを完了扱いにはしません。';t('.nail-r13-next').disabled=true;Object.assign(tour.style,{left:'8px',top:'8px'});return}t('.nail-r13-next').disabled=false;reveal(target);layout();requestAnimationFrame(layout)}
t('.nail-r13-prev').addEventListener('click',()=>{if(i>0){i--;renderStep()}});t('.nail-r13-next').addEventListener('click',()=>{if(i===steps.length-1)endTour();else{i++;renderStep()}});t('.nail-r13-end').addEventListener('click',endTour);tour.addEventListener('close',()=>{observer?.disconnect();observer=null;highlight.hidden=true;target=null;drag=null;manual=null;if(initial){for(const [el,x,y] of initial.navs){el.scrollLeft=x;el.scrollTop=y}window.scrollTo({left:initial.x,top:initial.y,behavior:'instant'});initial=null}entry.focus({preventScroll:true})});
handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=tour.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};handle.setPointerCapture(e.pointerId);e.preventDefault()});handle.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;manual={x:e.clientX-drag.x,y:e.clientY-drag.y};layout()});function stopDrag(e){if(drag?.id===e.pointerId){drag=null;if(handle.hasPointerCapture(e.pointerId))handle.releasePointerCapture(e.pointerId)}}handle.addEventListener('pointerup',stopDrag);handle.addEventListener('pointercancel',stopDrag);handle.addEventListener('keydown',e=>{const d={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];if(d){e.preventDefault();const r=tour.getBoundingClientRect();manual={x:r.left+d[0],y:r.top+d[1]};layout()}});
window.addEventListener('resize',layout);window.addEventListener('scroll',layout,true);window.addEventListener('pagehide',endTour);
})();
