// 정규강의 신청 링크: 받는 대로 아래 주소를 바꿔주세요. 비워두면 '곧 오픈' 안내가 떠요.
const COURSE_URL='https://insightmoneylab.com/courses/course-lowcost-motel-10th/';
// 혜택 링크는 비밀번호로 암호화된 assets/benefits.enc.json 에만 들어 있어요. 비밀번호가 맞을 때만 복호화돼요.
{
const PROGRAMS=[
 {id:'hostel',no:'PROGRAM 01',format:'분석 지도',hook:'우리 지역에도<br>호스텔이 몇 개나 있을까?',name:'호스텔 인사이트 지도',
  desc:'지역을 고르면 영업 중인 호스텔 수, 연도별 신규 인허가 추이, 용도지역 분포를 지도 한 장으로 보여줘요.',
  chips:['지역별 영업 중 호스텔 수','신규 인허가 추이','용도지역 분포'],tip:'관심 시·도를 고르고 호스텔 현황 표시를 켜보세요.',video:'hostel',action:'호스텔 인사이트 지도 열기'},
 {id:'stay',no:'PROGRAM 02',format:'지역 리포트',hook:'이 지역, 1년 내내<br>손님이 있을까?',name:'숙박업 입지 분석 인사이트',
  desc:'성수기·비수기, 월별 평균 객실 가격, 요금을 올릴 시기와 주변 관광 정보까지 운영 관점으로 정리해줘요.',
  chips:['성수기·비수기','월별 평균 객실 가격','요금 올릴 시기'],tip:'시·군·구를 고르고 인사이트 보기를 눌러보세요.',video:'stay',action:'입지 분석 인사이트 열기'},
 {id:'permit',no:'PROGRAM 03',format:'AI 검토',hook:'이 건물,<br>호스텔로 바꿀 수 있을까?',name:'AI 호스텔 검토기',
  desc:'매물 주소만 넣으면 용도지역·구조·학교보호구역·소방 등 호스텔 인허가 조건을 항목별로 확인해줘요.',
  chips:['인허가 가능성 조회','충족 항목 요약','항목별 판정'],tip:'입찰이나 계약 전에 매물 주소를 먼저 넣어보세요.',video:'permit',action:'AI 호스텔 검토기 열기'},
 {id:'motel',no:'PROGRAM 04',format:'매출 계산',hook:'이 모텔,<br>한 달에 얼마 벌까?',name:'모텔 유형별 매출 계산기',
  desc:'지역과 숙소 유형만 고르면 시장 평균 객단가를 불러오고, 객실 수와 예약률로 월 예상 매출을 계산해줘요.',
  chips:['시장 평균 객단가','객실 수·예약률 입력','월 예상 매출'],tip:'객실 수와 평일·주말 예약률을 넣어보세요.',video:'motel',action:'모텔 매출 계산기 열기'}
];
const STARTER_ACTIONS={ebook:'전자책 2권 받기',prompt:'AI 프롬프트 받기',hanok:'체크리스트 받기'};
const LOCKED_LABEL='비밀번호 입력하고 받기',LOCKED_PROGRAM='비밀번호 입력하고 사용하기';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

$('#program-list').innerHTML=PROGRAMS.map((p,i)=>`
<section class="benefit program${i%2?' rev':''}" id="program-${p.id}" aria-labelledby="pt-${p.id}">
 <div class="benefit-content">
  <div class="benefit-meta"><span class="benefit-number">${p.no}</span><span class="format">${p.format}</span></div>
  <h2>${p.hook}</h2>
  <h3 id="pt-${p.id}">${p.name}</h3>
  <p>${p.desc}</p>
  <div class="chips">${p.chips.map(c=>`<span>${c}</span>`).join('')}</div>
  <div class="tip"><small>이렇게 시작해보세요</small>${p.tip}</div>
  <a class="button locked-benefit" href="#unlock" data-id="${p.id}"><svg class="button-lock"><use href="#lock"/></svg><span>${LOCKED_PROGRAM}</span><svg class="button-arrow"><use href="#arrow"/></svg></a>
  <a class="guide-link" data-guide="${p.id}" hidden>사용 안내 보기</a>
 </div>
 <div class="demo">
  <div class="demo-label"><span><i></i>프로그램 사용 화면</span><button class="video-toggle" type="button" data-video="v-${p.id}">일시정지</button></div>
  <div class="browser"><div class="browser-top"><i></i><i></i><i></i><span>${p.name}</span></div>
  <video id="v-${p.id}" src="assets/${p.video}.mp4" poster="assets/${p.video}.jpg" autoplay loop muted playsinline preload="metadata" aria-label="${p.name} 사용 예시"></video></div>
 </div>
</section>`).join('');

const ACTIONS=Object.assign({},STARTER_ACTIONS,Object.fromEntries(PROGRAMS.map(p=>[p.id,p.action])));
let links=null;
const form=$('#password-form'),input=$('#master-password'),message=$('#password-message');

function notify(t){const el=$('#toast');el.textContent=t;el.classList.add('visible');clearTimeout(notify.t);notify.t=setTimeout(()=>el.classList.remove('visible'),3200);}
const decode=v=>Uint8Array.from(atob(v),c=>c.charCodeAt(0));
async function unlock(password){
  const res=await fetch('assets/benefits.enc.json',{cache:'no-store'});
  if(!res.ok)throw new Error('load');
  const p=await res.json();
  const mat=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:decode(p.salt),iterations:p.iterations,hash:'SHA-256'},mat,{name:'AES-GCM',length:256},false,['decrypt']);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(p.iv)},key,decode(p.data));
  return JSON.parse(new TextDecoder().decode(plain)).links;
}
const safeUrl=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:'';}catch(e){return '';}};

function setUnlocked(on,announce=true){
  if(!on)links=null;
  document.body.classList.toggle('unlocked',on);
  $('#unlock').classList.toggle('open',on);
  form.hidden=on;$('.unlocked-actions').hidden=!on;
  $('#unlock-title').textContent=on?'참여자 혜택 7종이 모두 열렸어요.':'비밀번호 하나로, 혜택 7종을 한 번에.';
  $('#unlock-description').textContent=on?'아래에서 원하는 혜택을 골라 바로 받아가세요.':'라이브에서 안내받은 비밀번호를 입력해주세요.';
  $('#gate-icon use').setAttribute('href',on?'#check':'#lock');
  $$('.collection-status use').forEach(u=>u.setAttribute('href',on?'#check':'#lock'));
  $$('.collection-text').forEach(t=>t.textContent=on?'혜택 열림':'비밀번호 입력 후 이용 가능');
  message.classList.remove('error');
  message.textContent=on?'라이브에 함께해주셔서 감사합니다.':'한 번 입력하면 아래 모든 혜택을 이용할 수 있어요.';
  input.removeAttribute('aria-invalid');input.value='';
  $$('.locked-benefit').forEach(b=>{
    const id=b.dataset.id,isProg=PROGRAMS.some(p=>p.id===id),url=on?safeUrl((links[id]||{}).url||''):'';
    b.classList.toggle('is-open',on);
    b.querySelector('span').textContent=on?(url?ACTIONS[id]:ACTIONS[id]+' (링크 준비 중)'):(isProg?LOCKED_PROGRAM:LOCKED_LABEL);
    b.dataset.ready=url?'1':'';
    if(isProg){b.href=url?'#bridge':'#unlock';b.removeAttribute('target');b.removeAttribute('rel');}
    else{b.href=url||'#unlock';if(url){b.target='_blank';b.rel='noopener noreferrer';}else{b.removeAttribute('target');b.removeAttribute('rel');}}
  });
  $$('.guide-link').forEach(g=>{
    const url=on?safeUrl((links[g.dataset.guide]||{}).guide||''):'';
    g.hidden=!url;if(url){g.href=url;g.target='_blank';g.rel='noopener noreferrer';}else g.removeAttribute('href');
  });
  if(!on)closeBridge(false);
  if(announce)notify(on?'혜택 7종이 열렸어요. 원하는 혜택을 골라주세요.':'모든 혜택을 다시 잠갔어요.');
}

/* 프로그램 4종 브릿지: 공용 계정·암호와 프로그램 링크는 복호화된 데이터에서만 채워져요 */
const bridge=$('#bridge');let bridgeReturn=null;
function openBridge(focusId){
  if(!links)return;
  const acc=links.account||{};
  $('#cred-id').textContent=acc.id||'준비 중';$('#cred-pw').textContent=acc.pw||'준비 중';
  $$('.copy').forEach(c=>{c.hidden=!(acc.id&&acc.pw);c.classList.remove('done');c.textContent='복사';});
  const list=$('#bridge-links');list.replaceChildren();
  PROGRAMS.forEach((p,i)=>{
    const url=safeUrl((links[p.id]||{}).url||'');
    const li=document.createElement('li');if(!url)li.className='pending';
    const a=document.createElement('a');
    if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';}
    if(p.id===focusId)a.classList.add('focus');
    const no=document.createElement('span');no.className='bl-no';no.textContent=String(i+1).padStart(2,'0');
    const tx=document.createElement('span');tx.className='bl-txt';
    const b=document.createElement('b');b.textContent=p.name;
    const sm=document.createElement('small');sm.textContent=p.chips.join(' · ');
    tx.append(b,sm);
    const go=document.createElement('span');go.className='bl-go';
    go.innerHTML=url?'열기<svg><use href="#arrow"/></svg>':'';if(!url)go.textContent='준비 중';
    a.append(no,tx,go);li.append(a);list.append(li);
  });
  bridgeReturn=document.activeElement;
  bridge.hidden=false;document.body.classList.add('bridge-open');
  const target=focusId?list.querySelector('a.focus'):null;
  (target||bridge.querySelector('.bridge-panel')).focus();
}
function closeBridge(restore=true){
  if(bridge.hidden)return;
  bridge.hidden=true;document.body.classList.remove('bridge-open');
  if(restore&&bridgeReturn&&bridgeReturn.focus)bridgeReturn.focus({preventScroll:true});
}
bridge.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeBridge();});
document.addEventListener('keydown',e=>{
  if(bridge.hidden)return;
  if(e.key==='Escape'){closeBridge();return;}
  if(e.key==='Tab'){
    const f=[...bridge.querySelectorAll('button:not([hidden]),a[href]')];if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
$$('.copy').forEach(btn=>btn.addEventListener('click',async()=>{
  const t=$('#'+btn.dataset.copy).textContent;
  try{await navigator.clipboard.writeText(t);}
  catch(e){const r=document.createRange();r.selectNodeContents($('#'+btn.dataset.copy));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);try{document.execCommand('copy');}catch(_){}sel.removeAllRanges();}
  $$('.copy').forEach(c=>{c.classList.remove('done');c.textContent='복사';});
  btn.classList.add('done');btn.textContent='복사됨';notify(btn.dataset.copy==='cred-id'?'계정을 복사했어요.':'암호를 복사했어요.');
}));
$('#open-bridge').addEventListener('click',()=>{
  if(!document.body.classList.contains('unlocked')){
    $('#unlock').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});
    input.focus({preventScroll:true});notify('라이브에서 안내한 비밀번호를 입력하면 프로그램 4종이 열려요.');return;
  }
  openBridge();
});

form.addEventListener('submit',async e=>{
  e.preventDefault();
  const pw=input.value.trim();
  if(!pw){message.textContent='비밀번호를 입력해주세요.';message.classList.add('error');input.setAttribute('aria-invalid','true');input.focus();return;}
  const sb=form.querySelector('[type=submit]');sb.disabled=true;
  try{links=await unlock(pw);setUnlocked(true);}
  catch(err){
    message.textContent=err&&err.name==='OperationError'?'비밀번호를 다시 확인해주세요.':'혜택을 불러오지 못했어요. 잠시 후 다시 시도해주세요.';
    message.classList.add('error');input.setAttribute('aria-invalid','true');
    form.classList.remove('shake');void form.offsetWidth;form.classList.add('shake');input.focus();
  }finally{sb.disabled=false;}
});
$('#toggle-password').addEventListener('click',e=>{
  const show=input.type==='password';input.type=show?'text':'password';
  e.currentTarget.setAttribute('aria-pressed',String(show));e.currentTarget.setAttribute('aria-label',show?'비밀번호 숨기기':'비밀번호 표시');
});
$('#relock').addEventListener('click',()=>{setUnlocked(false);input.focus({preventScroll:true});});
document.addEventListener('click',e=>{
  const b=e.target.closest('.locked-benefit');if(!b)return;
  if(!document.body.classList.contains('unlocked')){
    e.preventDefault();
    $('#unlock').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});
    input.focus({preventScroll:true});notify('라이브에서 안내한 비밀번호를 입력하면 혜택 7종이 함께 열려요.');
  }else if(!b.dataset.ready){e.preventDefault();notify('이 혜택은 링크를 준비하고 있어요. 단톡방 공지를 확인해주세요.');}
  else if(PROGRAMS.some(p=>p.id===b.dataset.id)){e.preventDefault();openBridge(b.dataset.id);}
});
$$('.video-toggle').forEach(btn=>{
  const v=document.getElementById(btn.dataset.video);if(!v)return;
  const sync=()=>{btn.textContent=v.paused?'재생하기':'일시정지';};
  btn.addEventListener('click',()=>{if(v.paused)v.play().catch(()=>{});else v.pause();});
  v.addEventListener('play',sync);v.addEventListener('pause',sync);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.autoplay=false;v.pause();}
  sync();
});
const vio=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting){if(v.dataset.user!=='paused')v.play().catch(()=>{});}else v.pause();}),{threshold:.2});
$$('video').forEach(v=>vio.observe(v));

$$('[data-course]').forEach(a=>{
  const u=safeUrl(COURSE_URL);
  if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';}
  else a.addEventListener('click',e=>{if(a.classList.contains('course-bar')||a.closest('.course')){e.preventDefault();
    if(!a.closest('.course'))document.getElementById('course').scrollIntoView({behavior:'smooth',block:'center'});
    else notify('정규강의 신청 링크는 곧 열려요. 단톡방 공지를 확인해주세요.');}});
});
}
