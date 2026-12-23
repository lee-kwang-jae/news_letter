(function(){
  var nav=document.getElementById('pager'); if(!nav) return;
  var root=(document.querySelector('meta[name=newsletter-root]')||{}).content||'./';
  var onRoot=(root==='./');
  fetch(root+'issues.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(list){
    // 예전 공유 링크(?호수)는 해당 호로 보낸다
    var q=onRoot && location.search.match(/^\?(\d+)$/);
    if(q){ for(var k=1;k<list.length;k++){ if(list[k].no===+q[1]){ location.replace(root+'issues/'+list[k].date+'/'); return; } } }
    var p=location.pathname, cur=0;
    var m=p.match(/issues\/(\d{4}-\d\d-\d\d)/);
    if(m){ list.forEach(function(x,i){ if(x.date===m[1]) cur=i; }); }
    var href=function(i){ return i===0 ? root : root+'issues/'+list[i].date+'/'; };
    var n=list.length, h='<div class="pg-row">';
    // 숫자는 3페이지씩 보여 주고, 앞뒤 이동은 동그란 화살표 버튼 (2026-12-21 사용자 요청)
    var g=Math.floor(cur/3)*3;
    h+= cur>0 ? '<a class="pg-c" href="'+href(cur-1)+'" aria-label="이전 호">‹</a>' : '<span class="pg-c off" aria-hidden="true">‹</span>';
    for(var i=g;i<Math.min(g+3,n);i++){
      h+= i===cur ? '<span class="pg cur" aria-current="page">'+(i+1)+'</span>' : '<a href="'+href(i)+'">'+(i+1)+'</a>';
    }
    h+= cur<n-1 ? '<a class="pg-c" href="'+href(cur+1)+'" aria-label="다음 호">›</a>' : '<span class="pg-c off" aria-hidden="true">›</span>';
    h+='</div><div class="pg-info">'+list[cur].no+'호 · '+list[cur].date.replace(/-/g,'.')+'</div>';
    nav.innerHTML=h;
  }).catch(function(){ nav.hidden=true; });
})();
