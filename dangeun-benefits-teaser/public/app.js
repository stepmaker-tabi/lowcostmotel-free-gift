// 예고 버전: 혜택은 잠긴 상태로 보여주고, 라이브 시작까지 남은 시간을 표시해요.
{
const LIVE=new Date('2026-11-29T19:30:00+09:00').getTime();
const PROGRAMS=[
 {id:'hostel',no:'PROGRAM 01',format:'분석 지도',hook:'우리 지역에도<br>호스텔이 몇 개나 있을까?',name:'호스텔 인사이트 지도',
  desc:'지역을 고르면 영업 중인 호스텔 수, 연도별 신규 인허가 추이, 용도지역 분포를 지도 한 장으로 보여줘요.',
  chips:['지역별 영업 중 호스텔 수','신규 인허가 추이','용도지역 분포'],video:'hostel'},
 {id:'stay',no:'PROGRAM 02',format:'지역 리포트',hook:'이 지역, 1년 내내<br>손님이 있을까?',name:'숙박업 입지 분석 인사이트',
  desc:'성수기·비수기, 월별 평균 객실 가격, 요금을 올릴 시기와 주변 관광 정보까지 운영 관점으로 정리해줘요.',
  chips:['성수기·비수기','월별 평균 객실 가격','요금 올릴 시기'],video:'stay'},
 {id:'permit',no:'PROGRAM 03',format:'AI 검토',hook:'이 건물,<br>호스텔로 바꿀 수 있을까?',name:'AI 호스텔 검토기',
  desc:'매물 주소만 넣으면 용도지역·구조·학교보호구역·소방 등 호스텔 인허가 조건을 항목별로 확인해줘요.',
  chips:['인허가 가능성 조회','충족 항목 요약','항목별 판정'],video:'permit'},
 {id:'motel',no:'PROGRAM 04',format:'매출 계산',hook:'이 모텔,<br>한 달에 얼마 벌까?',name:'모텔 유형별 매출 계산기',
  desc:'지역과 숙소 유형만 고르면 시장 평균 객단가를 불러오고, 객실 수와 예약률로 월 예상 매출을 계산해줘요.',
  chips:['시장 평균 객단가','객실 수·예약률 입력','월 예상 매출'],video:'motel'}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

$('#program-list').innerHTML=PROGRAMS.map((p,i)=>`
<section class="benefit program${i%2?' rev':''}" id="program-${p.id}" aria-labelledby="pt-${p.id}">
 <div class="b-head">
  <div class="benefit-meta"><span class="benefit-number">${p.no}</span><span class="format">${p.format}</span></div>
  <h2 class="hook">${p.hook}</h2>
  <h3 id="pt-${p.id}">${p.name}</h3>
 </div>
 <div class="b-media demo">
  <div class="demo-label"><span><i></i>프로그램 사용 화면</span><button class="video-toggle" type="button" data-video="v-${p.id}">일시정지</button></div>
  <div class="browser"><div class="browser-top"><i></i><i></i><i></i><span>${p.name}</span></div>
  <video id="v-${p.id}" src="assets/${p.video}.mp4" poster="assets/${p.video}.jpg" autoplay loop muted playsinline preload="metadata" aria-label="${p.name} 사용 예시"></video></div>
 </div>
 <div class="b-body">
  <p class="desc">${p.desc}</p>
  <div class="chips">${p.chips.map(c=>`<span>${c}</span>`).join('')}</div>
  <a class="button locked-benefit" href="#unlock"><svg class="button-lock"><use href="#lock"/></svg><span>오늘 라이브에서 공개</span><svg class="button-arrow"><use href="#arrow"/></svg></a>
 </div>
</section>`).join('');

function notify(t){const el=$('#toast');el.textContent=t;el.classList.add('visible');clearTimeout(notify.t);notify.t=setTimeout(()=>el.classList.remove('visible'),3200);}
document.addEventListener('click',e=>{
  if(!e.target.closest('.locked-benefit'))return;
  e.preventDefault();
  $('#unlock').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});
  notify('혜택 비밀번호는 오늘 저녁 7시 30분 라이브에서 공개돼요.');
});

const pad=n=>String(n).padStart(2,'0');
function tick(){
  const left=LIVE-Date.now();
  if(left<=0){
    $('#countdown').hidden=true;
    $('#unlock-title').textContent='지금 라이브가 진행 중이에요.';
    $('#unlock-description').textContent='라이브에서 안내하는 비밀번호로 혜택 7종을 받아가세요.';
    $('#cd-msg').textContent='다시보기는 없어요. 지금 바로 들어와 주세요.';
    return;
  }
  const s=Math.floor(left/1000);
  $('#cd-h').textContent=pad(Math.floor(s/3600));$('#cd-m').textContent=pad(Math.floor(s%3600/60));$('#cd-s').textContent=pad(s%60);
  setTimeout(tick,1000-(Date.now()%1000));
}
tick();

$$('.video-toggle').forEach(btn=>{
  const v=document.getElementById(btn.dataset.video);if(!v)return;
  const sync=()=>{btn.textContent=v.paused?'재생하기':'일시정지';};
  btn.addEventListener('click',()=>{if(v.paused){v.dataset.user='';v.play().catch(()=>{});}else{v.dataset.user='paused';v.pause();}});
  v.addEventListener('play',sync);v.addEventListener('pause',sync);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.autoplay=false;v.pause();v.dataset.user='paused';}
  sync();
});
const vio=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting){if(v.dataset.user!=='paused')v.play().catch(()=>{});}else v.pause();}),{threshold:.2});
$$('video').forEach(v=>vio.observe(v));
}
