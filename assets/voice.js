/* 우화소 1분 뉴스 — 발행 당일(KST)에만 표시, 재생 버튼을 눌러야 MP3를 불러온다(자동재생·사전 다운로드 없음) */
(function(){
  var box=document.getElementById('voice-box'); if(!box) return;
  var root=(document.querySelector('meta[name=newsletter-root]')||{}).content||'./';
  function kstToday(){
    var q=location.hostname==='localhost'?new URLSearchParams(location.search).get('kst'):null; // 시험용(로컬 전용)
    if(q) return q;
    return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date());
  }
  fetch(root+'audio.json',{cache:'no-store'}).then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(a){
    if(!a||!a.url||a.date!==kstToday()) return;           // 자정 지나면 숨김
    box.innerHTML='<div class="voice"><button type="button" id="v-btn" aria-label="재생">▶</button>'+
      '<div class="v-main"><div class="v-title">우화소 1분 뉴스 듣기</div>'+
      '<div class="v-sub">AI 생성 음성 · 약 1분</div><div class="v-bar" id="v-bar"><i id="v-fill"></i></div></div>'+
      '<div class="v-time" id="v-time">0:00</div></div>';
    box.hidden=false;
    var au=null,btn=document.getElementById('v-btn'),fill=document.getElementById('v-fill'),tm=document.getElementById('v-time');
    function fmt(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
    btn.addEventListener('click',function(){
      if(!au){
        au=new Audio(); au.preload='none'; au.src=a.url;  // 이 순간에만 MP3 요청
        au.addEventListener('timeupdate',function(){ if(au.duration){fill.style.width=(au.currentTime/au.duration*100)+'%';} tm.textContent=fmt(au.currentTime)+' / '+fmt(au.duration);});
        au.addEventListener('ended',function(){btn.textContent='▶';});
        au.addEventListener('error',function(){box.hidden=true;});
        document.getElementById('v-bar').addEventListener('click',function(e){ if(au.duration){var r=this.getBoundingClientRect();au.currentTime=au.duration*(e.clientX-r.left)/r.width;} });
      }
      if(au.paused){ au.play(); btn.textContent='❚❚'; btn.setAttribute('aria-label','일시정지'); }
      else{ au.pause(); btn.textContent='▶'; btn.setAttribute('aria-label','재생'); }
    });
  }).catch(function(){});
})();
